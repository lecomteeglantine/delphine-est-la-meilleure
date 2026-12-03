const categories = [
{ id:'accord', icon:'🤝', title:'J’approuve, mais autrement', desc:'Pour le directeur. Sans jamais prononcer la formule interdite.', button:'Je valide autrement', levels:[
`Votre analyse me paraît tout à fait pertinente.
Je souscris à cette approche.
Nous sommes sur la même longueur d’onde.
Je partage votre lecture de la situation.
Cette proposition me convient parfaitement.
Vous prêchez une convaincue.
Voilà une orientation que je peux soutenir.
C’est également ma façon de voir les choses.
Votre raisonnement trouve un écho favorable de mon côté.
Cette solution recueille mon entière adhésion.
Nous convergeons sur ce point.
Je fais volontiers mienne cette conclusion.
Cela rejoint exactement mon analyse.
Je valide cette perspective.
Cette option me semble judicieuse.
Je n’y vois aucune objection.
Vous résumez parfaitement ma pensée.
Je suis favorable à cette proposition.
Cette direction me paraît la bonne.
Je rejoins votre position.`,
`Mon ministère intérieur a donné son aval.
Le comité Delphine a voté à l’unanimité.
Je constate une convergence administrative réjouissante.
Mes neurones ont signé le procès-verbal.
Cette proposition obtient le tampon Delphine.
Mon enthousiasme est conforme au règlement intérieur.
Nous voilà synchronisés sans intervention du service informatique.
Je valide avec une sobriété institutionnelle exemplaire.
Le consensus vient de franchir la porte de mon bureau.
Mon radar à bonnes idées vient de s’allumer.
Je ne décèle aucune anomalie dans votre raisonnement.
Mon bulletin de vote ne laisse place à aucun suspense.
Le service des objections est exceptionnellement fermé.
Cette idée passe le contrôle technique haut la main.
Je constate un alignement des planètes administratives.
Mon cerveau vient de répondre favorablement à votre appel d’offres.
Le dossier est recevable, et même sympathique.
J’applaudis intérieurement, par souci de discrétion.
La commission de validation n’a émis aucune réserve.
Votre proposition est éligible à mon approbation sans justificatif supplémentaire.`,
`Habemus consensus !
Je ratifie ce traité sans même convoquer le Parlement.
Que l’on sonne les cloches de la concorde !
Je grave cette conclusion dans le marbre de la photocopieuse.
Le Vatican de mon bureau a rendu un avis favorable.
Même mon agrafeuse approuve.
J’acquiesce avec la ferveur d’un vendredi à 16 h 59.
Mon âme administrative vient de signer en bas à droite.
Le jury international de Delphinie vous décerne douze points.
Je valide au nom du café, du classeur et du Saint Tampon.
Mon dernier neurone disponible vous adresse une standing ovation.
Je m’incline devant cette impeccable démonstration de logique bureaucratique.
Le conseil des sages de mon tiroir de droite approuve.
Je n’ai même pas besoin d’un deuxième café pour souscrire.
Ce moment historique mérite une plaque commémorative près de l’imprimante.
Je confère à votre idée le label d’excellence delphinienne.
Mon scepticisme est parti en RTT.
Le consensus est si parfait que je soupçonne un bug.
J’entérine, je ratifie, je tamponne : vive la République administrative !
L’Histoire retiendra que nous fûmes deux à avoir raison.`]},
{ id:'tel',icon:'☎',title:'Allô, ici Delphine',desc:'Décrocher sans perdre son sens de l’humour.',button:'Une nouvelle formule',levels:[
`Bonjour, Delphine à votre écoute, que puis-je résoudre aujourd’hui ?
Bonjour, vous avez atteint le service des solutions, je vous écoute.
Delphine, bonjour ! Quel dossier a décidé de nous réunir ?
Bonjour, ici le quartier général administratif.
Delphine à l’appareil, racontez-moi tout.
Bonjour, bienvenue du côté des solutions.
Delphine, bonjour, je suis tout ouïe.
Bonjour, la ligne est ouverte et les dossiers aussi.
Delphine à l’écoute, quelle est notre mission du jour ?
Bonjour, comment puis-je simplifier votre journée ?
Bonjour, service administratif, les neurones sont opérationnels.
Delphine à votre service, quel est le sujet du jour ?
Bonjour, vous êtes au bon endroit, du moins je l’espère.
Delphine, bonjour, prête à démêler les fils.
Bonjour, dites-moi ce qui vous amène jusqu’à mon téléphone.
Delphine à l’appareil, je vous écoute attentivement.
Bonjour, service des affaires résolubles.
Bonjour, allons droit au dossier.
Delphine, bonjour, on va tâcher de trouver une solution.
Bonjour, permanence administrative et bonne humeur.`,
`Delphine, brigade de déminage administratif, bonjour.
Allô, bureau des miracles, délai de réalisation variable.
Service après-vente de la bureaucratie, bonjour !
Delphine à l’appareil, ma boule de cristal est en maintenance.
Bonjour, ici la tour de contrôle des dossiers en perdition.
Allô, cellule de crise et caféine, je vous écoute.
Bienvenue à Delphine Assistance, sans musique d’attente.
Bonjour, service des objets administratifs non identifiés.
Delphine, département des complications imprévues, bonjour.
Bonjour, agence de voyages vers la solution.
Allô, ici le dernier rempart avant le formulaire B12.
Delphine à l’écoute, le café est chaud, les dossiers aussi.
Bonjour, ministère des petites urgences et des grandes surprises.
Allô, service de traduction du langage administratif en français courant.
Bonjour, vous avez joint une personne, pas un chatbot !
Delphine, direction générale du système D, bonjour.
Bonjour, le standard des mystères de la vie de bureau.
Allô, antenne locale de la patience internationale.
Delphine à l’appareil, je prends les bonnes nouvelles en priorité.
Bonjour, les miracles sont traités dans l’ordre d’arrivée.`,
`Allô, Delphine, exorcisme de tableaux Excel, bonjour.
Service des causes désespérées, option dossiers incomplets.
Bonjour, SOS Tampon, quel est le niveau de sinistre ?
Allô, Poudlard administratif, section sortilèges et signatures.
Delphine Airlines, veuillez attacher vos justificatifs.
Bonjour, la République indépendante de mon bureau vous écoute.
Allô, cellule psychologique des photocopieuses traumatisées.
Delphine, détective privée spécialisée dans les pièces jointes disparues.
Bienvenue à Jurassic Bureau, attention aux dossiers fossilisés.
Allô, centre de tri des urgences autoproclamées.
Bonjour, ici le 18 des incendies administratifs métaphoriques.
Delphine à l’appareil, ni oracle ni magicienne, mais on va essayer.
Allô, bureau des miracles, les apparitions sont sur rendez-vous.
Bonjour, Delphine Express, livraison de solutions non contractuelle.
Allô, la hotline du chaos organisé vous souhaite la bienvenue.
Delphine, responsable du multivers administratif, à votre écoute.
Bonjour, plateau de tournage de Mission Impossible : le dossier complet.
Allô, l’Académie nationale du formulaire oublié.
Bonjour, Delphine, championne départementale de patience, catégorie poids lourds.
Allô, vous avez atteint le boss final de la paperasse.`]},
{ id:'fin',icon:'🚪',title:'Cette conversation a assez duré',desc:'Clore un échange avant que le capital patience ne s’effondre.',button:'Trouver la sortie',levels:[
`Je pense que nous avons fait le tour de la question.
Je vous propose d’en rester là pour aujourd’hui.
Nous pourrons reprendre si des éléments nouveaux apparaissent.
Je dois maintenant me consacrer à d’autres dossiers.
Je préfère que nous clôturions cet échange.
Je prends note de votre position et vous souhaite une bonne journée.
Je ne pense pas que prolonger cet échange soit constructif.
Nous avons chacun exposé notre point de vue.
Je vous invite à me transmettre la suite par écrit.
Je vais devoir mettre un terme à notre conversation.
Je propose que nous revenions aux priorités du jour.
Nous n’avançons plus sur ce sujet, arrêtons-nous ici.
Je préfère prendre congé maintenant.
Je n’ai rien de plus à ajouter.
Merci pour cet échange, je vais poursuivre mon travail.
Je pense que l’essentiel a été dit.
Je vous demande de respecter la fin de cet échange.
Nous allons en rester à ces éléments.
Je ne suis pas disponible pour prolonger la discussion.
Je souhaite que cette conversation s’arrête ici.`,
`Je crois que nous avons épuisé le potentiel narratif de ce dossier.
Cette réunion improvisée a dépassé son quota de rebondissements.
Je propose une clôture anticipée pour cause de rendement décroissant.
Nous avons déjà fait trois fois le tour du rond-point.
Mon agenda réclame la restitution de ma personne.
Je vais libérer cette conversation de ses obligations.
Je propose de ne pas commander une saison supplémentaire.
Mon capital conversationnel est arrivé à échéance.
Nous sommes en train de recycler nos propres arguments.
Je clos le dossier oral avant qu’il ne devienne une saga.
Le débat a atteint sa date limite de consommation.
Je préfère conserver un peu de patience pour la suite de la journée.
Nous avons atteint le générique de fin.
Cette conversation mérite maintenant un repos bien mérité.
Je vais restituer mon cerveau à ses activités initiales.
Notre échange vient d’atteindre son point de saturation.
Je propose de fermer cette parenthèse avant qu’elle ne devienne un chapitre.
Le temps de parole additionnel n’a pas été budgété.
Je crois que le point final s’impatiente.
Nous allons laisser les mots se reposer.`,
`Je prononce la dissolution de cette conversation.
Rideau. Merci aux artistes et bonne soirée.
Mon quota de diplomatie vient de passer en découvert.
Je déclare cette épreuve olympique terminée.
La suite de cette conversation ne sera pas diffusée.
Même Netflix aurait annulé cette série.
Je rends l’antenne à la vie réelle.
Mon dernier neurone vient de déposer son préavis.
Cette conversation va rejoindre les archives nationales.
L’échange est clos pour travaux de reconstruction de ma patience.
Le hamster dans ma tête refuse de continuer à pédaler.
Vous êtes cordialement invité à poursuivre ce débat sans moi.
Je quitte ce manège avant de devoir acheter un abonnement.
Fin de transmission, Houston.
Mon âme vient de cliquer sur « quitter la réunion ».
Je mets officiellement cette conversation à la retraite.
Je ferme le rideau avant que le public ne réclame un remboursement.
L’expérience scientifique est terminée : nous tournons en rond.
Le service des discussions interminables ferme définitivement ses portes.
Je vous laisse en tête-à-tête avec le sujet.`]},
{ id:'osef',icon:'🫖',title:'Le détachement diplomatique',desc:'Dire « J’en ai rien à foutre » sans incident diplomatique.',button:'M’en détacher élégamment',levels:[
`Ce sujet ne relève pas de mes préoccupations actuelles.
Je vous laisse apprécier ce point à votre convenance.
Je n’ai pas de préférence particulière à ce sujet.
Cette question ne nécessite pas mon intervention.
Je ne souhaite pas me positionner sur ce point.
Je vous laisse toute latitude pour décider.
Cela ne modifie pas mes priorités.
Je n’ai pas d’intérêt particulier à intervenir dans ce dossier.
Je vous laisse le soin d’en juger.
Ce point n’appelle pas de commentaire de ma part.
Je préfère concentrer mon attention sur d’autres sujets.
Cela n’a pas d’incidence sur mon travail.
Je ne me sens pas particulièrement concernée.
Ce sujet peut avancer sans ma contribution.
Je n’ai pas d’avis à faire valoir.
Je vous fais confiance pour gérer cette question.
Ce n’est pas un enjeu pour moi.
Je n’ai rien à arbitrer à ce stade.
Cette information ne requiert aucune action de mon côté.
Je réserve mon énergie à d’autres priorités.`,
`Mon enthousiasme à ce sujet demeure très mesuré.
Je suis d’une neutralité presque olympique.
Mon intérêt pour cette question est essentiellement théorique.
Le sujet n’a pas franchi le seuil de mes préoccupations.
Je cultive à cet égard une sérénité remarquable.
Mon implication émotionnelle est administrativement nulle.
Mon attention a été réaffectée à des missions prioritaires.
Cette information n’a provoqué aucun mouvement de foule dans mon cerveau.
Je ne prévois pas de mobiliser une cellule de crise.
Mon baromètre de l’inquiétude reste au beau fixe.
Je conserve une distance réglementaire avec ce sujet.
Je laisse cette passion à ceux qui la nourrissent.
Mon investissement personnel est volontairement minimaliste.
Je ne souhaite pas perturber ma tranquillité pour si peu.
Mon comité intérieur n’a pas jugé utile de se réunir.
Je vous adresse un intérêt de courtoisie.
Cette question n’a pas obtenu de créneau dans mon agenda mental.
Le budget émotionnel correspondant est épuisé.
Je suis admirative de mon propre détachement.
Mon indifférence est parfaitement organisée.`,
`Mon taux de préoccupation est indétectable par les instruments actuels.
Même mon indifférence trouve ce sujet secondaire.
Je lui souhaite une longue et heureuse vie loin de mes priorités.
Je n’ai pas renouvelé mon abonnement à cette problématique.
Le ministère de mes préoccupations a classé le dossier sans suite.
Mon intérêt a pris un aller simple pour les Seychelles.
Je vous offre toute la liberté de vous passionner sans moi.
Mon implication est aussi tangible qu’une licorne en congé maternité.
Cette nouvelle n’a pas troublé la surface de mon thé.
Je suis personnellement absente de cette tempête dans un verre d’eau.
J’ai tenté de m’en émouvoir, mais le service était fermé.
Ma dernière molécule d’intérêt a quitté le bâtiment.
Il faudrait un microscope électronique pour mesurer mon inquiétude.
Cette affaire peut prospérer dans le vaste royaume de ce qui ne me regarde pas.
Mon zen intérieur refuse catégoriquement de commenter.
Je ne suis pas actionnaire de cette inquiétude.
Je suis en grève reconductible de l’intérêt pour ce sujet.
Je délègue officiellement mon indignation à l’univers.
La flamme de ma curiosité n’a pas résisté au courant d’air.
Je demeure spectatrice non abonnée de ce feuilleton.`]}
].map(c=>({...c,levels:c.levels.map(s=>s.split('\n'))}));

// Nouvelles répliques indépendantes, classées par situation et registre.
const extras = [
[
`Votre proposition répond à mes attentes.
Je retiens cette orientation avec plaisir.
Cette conclusion me semble parfaitement fondée.
Je peux pleinement soutenir cette décision.
Vous avez mis le doigt sur le point essentiel.
C'est précisément la solution que j'envisageais.
Je reconnais la pertinence de votre argument.
Votre point de vue rejoint le mien.
Je suis acquise à cette idée.
Cette piste mérite effectivement d'être privilégiée.
Nous arrivons au même constat.
C'est une décision qui me paraît cohérente.
J'adhère sans réserve à cette démarche.
Cette analyse me parle tout à fait.
Nous sommes en phase sur le fond.
Votre proposition emporte mon adhésion.
C'est une lecture que je partage volontiers.
Je n'aurais pas formulé les choses autrement.
Je considère cette option comme la plus adaptée.
Nous pouvons avancer dans cette direction.`,
`Le tampon officiel est sorti de son tiroir.
Mon conseil d'administration personnel vient d'approuver.
Cette proposition obtient la certification Delphine ISO 100 %.
Mon tableau Excel intérieur affiche du vert.
Les voyants de la Delphinométrie sont au vert.
Je viens de cocher la case « excellente idée ».
Le consensus a obtenu son badge d'accès.
Ma réserve naturelle d'objections est en jachère.
Le bureau des contre-propositions n'a rien à déclarer.
Vous avez obtenu un oui sans formulaire complémentaire.
C'est validé jusque dans les cellules fusionnées.
L'idée est homologuée par mon comité de bon sens.
Mon parapheur mental ne demande aucune correction.
Vous venez de décrocher le label maison.
Le jury des bonnes idées vous attribue sa voix.
Cette proposition mérite un trombone doré.
Je vous accorde le visa de la logique.
Ma boussole administrative pointe exactement par là.
Je tamponne cette décision avec enthousiasme mesuré.
Mon agenda et moi souscrivons à ce projet.`,
`Je proclame l'union sacrée de nos deux raisonnements.
Un miracle : mes objections ont disparu avant la réunion.
Que l'on apporte le champagne et le parapheur !
Même la photocopieuse refuse de contester cette idée.
Les archives nationales peuvent consigner ce moment historique.
Mon approbation vient d'obtenir le statut de monument classé.
L'opposition a perdu tous ses sièges dans mon cerveau.
Je m'incline devant cette démonstration de bon sens administratif.
Cette décision entre au Panthéon des idées recevables.
Le syndicat de mes neurones organise une ovation debout.
Je signe des deux mains et éventuellement du pied gauche.
Nous venons de découvrir la fusion nucléaire des opinions.
Je demande une minute de réjouissance silencieuse.
Mon esprit critique vient de poser sa démission pour la journée.
Même mon chat aurait voté pour, s'il avait reçu la convocation.
Mon désaccord présumé est officiellement porté disparu.
Les huissiers peuvent constater mon adhésion.
Que l'on grave cet instant sur la machine à café.
J'ordonne une pluie symbolique de confettis réglementaires.
Le Royaume de Delphinie ratifie solennellement votre proposition.`
],
[
`Bonjour, vous êtes bien au service administratif, que puis-je faire pour vous ?
Delphine à l'appareil, comment puis-je vous renseigner ?
Bonjour, je prends votre demande, je vous écoute.
Bienvenue au bureau des solutions, que puis-je pour vous ?
Service administratif, bonjour, nous allons regarder cela ensemble.
Bonjour, Delphine vous écoute attentivement.
Bonjour, dites-moi ce qui vous amène.
Delphine, à votre disposition pour examiner votre demande.
Bonjour, quel dossier mérite notre attention aujourd'hui ?
Service administratif, à l'écoute de votre question.
Bonjour, nous allons essayer de trouver la bonne personne.
Delphine au téléphone, bienvenue à bord.
Bonjour, faisons le point sur votre demande.
Bonjour, vous avez joint le bon interlocuteur, je l'espère !
Delphine à votre écoute, à quel sujet appelez-vous ?
Bonjour, je vous invite à me présenter votre situation.
Service administratif, bonjour, quel est votre besoin ?
Bonjour, ouvrons ensemble le bon dossier.
Delphine à l'appareil, en quoi puis-je vous être utile ?
Bonjour, quel problème allons-nous résoudre aujourd'hui ?`,
`Allô, tour de contrôle administrative, autorisation de parler accordée.
Bureau des miracles raisonnables, bonjour !
Allô, ici le standard, où les urgences font la queue.
Service des dossiers qui voyagent, quelle est leur destination ?
Bienvenue à la hotline des trombones heureux.
Bureau de traduction du jargon institutionnel, je vous écoute.
Allô, Delphine, entre deux tableaux Excel.
Service de navigation dans les méandres administratifs, bonjour.
Bienvenue au guichet des questions existentielles.
Ici le centre de tri des problèmes, quelle est votre catégorie ?
Allô, laboratoire expérimental de solutions, bonjour.
Delphine au micro, le mot de passe est « bonjour ».
Service des mystères de la paperasse, quel est votre indice ?
Bureau des formulaires perdus et retrouvés, bonjour.
Allô, vous êtes en communication avec une personne presque reposée.
Centre de déminage des malentendus, je vous écoute.
Service des urgences relatives, à vous l'antenne.
Delphine, seule aux commandes de ce petit navire administratif.
Bienvenue dans notre espace de haute technicité bureaucratique.
Allô, ici le service des réponses humaines, sans robot ni musique d'attente.`,
`Allô, Vatican des justificatifs, avez-vous confessé vos pièces manquantes ?
Bienvenue au tribunal international des dossiers incomplets.
Ici la NASA administrative, votre demande est-elle en orbite ?
Allô, bureau des légendes urbaines et des délais impossibles.
Centre de recherches sur les mails jamais lus, bonjour.
Vous avez joint le dernier rempart avant l'apocalypse documentaire.
Allô, cellule de négociation avec les imprimantes hostiles.
Delphine à l'appareil, pour un miracle tapez deux fois dans vos mains.
Bureau des aventures improbables en milieu institutionnel.
Ici les pompiers du secrétariat, le feu est-il réel ou métaphorique ?
Bienvenue sur Radio Parapheur, vous êtes notre premier auditeur volontaire.
Allô, préfecture intergalactique du formulaire B-42.
Ici le service après-vente des décisions prises sans nous.
Delphine à l'antenne, votre appel sera jugé par un jury de stylos Bic.
Allô, bureau de réclamation auprès des forces du destin.
Bienvenue au musée des procédures oubliées, souhaitez-vous une visite guidée ?
Service météo administrative : risque de précipitations de courriels.
Ici les Nations unies du classeur, quel conflit devons-nous arbitrer ?
Delphine, survivante officielle du lundi matin, bonjour !
Allô, centre spatial du secrétariat, Houston, quel est votre problème ?`
],
[
`Je pense que nous avons suffisamment abordé ce sujet.
Je vous propose de mettre un terme à cet échange pour aujourd'hui.
Je dois maintenant revenir à mes autres missions.
Nous avons fait le tour des points utiles.
Je ne souhaite pas poursuivre cette discussion.
Je vous remercie de respecter ma décision de conclure.
Nous pourrons reprendre si de nouveaux éléments apparaissent.
Je préfère que nous en restions là.
Je n'ai rien de plus à ajouter à ce stade.
Cette conversation ne nous permet plus d'avancer.
Je vous propose de clore ce point.
Je dois reprendre le fil de mon travail.
Je considère cet échange comme terminé.
Nous avons chacun exposé notre position.
Je vous laisse réfléchir à ce qui a été dit.
Je vais désormais consacrer mon temps à d'autres dossiers.
Nous pouvons arrêter ici sans nous répéter davantage.
Je vous remercie, je vais devoir prendre congé.
Je préfère consacrer la suite de ma journée à des échanges constructifs.
Je mets fin à cette conversation maintenant.`,
`Le générique de fin peut commencer.
Notre conversation arrive à son terminus, merci de descendre.
Je crois que nous avons épuisé le catalogue des arguments.
Ce dossier mérite désormais un peu de silence.
Le rideau administratif va se refermer.
Ma disponibilité vient d'atteindre sa date de péremption.
Je ferme le classeur de cette discussion.
Nous avons atteint le dernier épisode de la saison.
Je propose une dissolution à l'amiable de notre échange.
Mon agenda me rappelle à l'ordre avec insistance.
La conversation a dépassé son temps réglementaire.
Les archives peuvent accueillir cet échange dès maintenant.
Je vais remettre mon cerveau sur son dossier initial.
Je suggère d'arrêter les frais de fonctionnement verbal.
Notre débat a fait suffisamment de tours de manège.
Le compteur de répétitions commence à chauffer.
Je laisse cette conversation prendre des vacances.
Le service des suites de cette discussion est fermé.
Nous sommes arrivés au bout du rouleau argumentatif.
Je vais réaffecter mon attention à une mission productive.`,
`Je prononce la fermeture administrative de ce feuilleton.
Je décrète l'évacuation immédiate de mon espace mental.
La saison suivante de cette discussion n'a pas été commandée.
Mon quota de patience a déposé le bilan.
Cette conversation est officiellement débranchée du secteur.
Je refuse de financer un tour supplémentaire de ce carrousel.
Même le conseil constitutionnel de ma patience a rendu son verdict.
Le débat vient de perdre sa licence d'exploitation.
Le musée des conversations inutiles réclame cette pièce.
Je mets fin au spectacle avant l'entracte de trop.
Les crédits alloués à votre monologue sont épuisés.
Le navire de la diplomatie quitte le port sans escale.
Mon cerveau exige un cessez-le-feu immédiat.
Ce dossier part en exil dans le classeur des affaires classées.
J'ai décidé de ne pas acheter le coffret intégral de cette conversation.
La porte de sortie de ce labyrinthe est ici, je l'emprunte.
La commission d'enquête sur mon endurance demande une suspension définitive.
Je coupe l'alimentation de ce moulin à paroles.
Le guichet de ma patience a baissé son rideau métallique.
La République de Delphine met un terme aux négociations.`
],
[
`Ce sujet ne relève pas de mes priorités.
Je vous laisse apprécier l'importance de cette question.
Je n'ai pas de position particulière sur ce point.
Cela ne nécessite pas mon intervention.
Je n'ai pas de réaction spécifique à cette information.
Je préfère ne pas m'investir dans cette affaire.
Ce n'est pas un sujet auquel je souhaite consacrer du temps.
Je laisse les personnes concernées en décider.
Je prends acte sans commentaire particulier.
Cela n'appelle pas de réponse de ma part.
Je ne me sens pas directement concernée.
Je préfère concentrer mon attention sur mes responsabilités.
Je n'ai pas d'attente personnelle à ce sujet.
Je n'envisage pas de suite à donner de mon côté.
Cette question peut être traitée indépendamment de moi.
Je laisse cette information à votre appréciation.
Je ne souhaite pas en faire un enjeu personnel.
Cela ne modifie pas ma façon de travailler.
Je n'éprouve pas le besoin d'approfondir.
Je ne compte pas mobiliser de ressources sur cette question.`,
`Mon intérêt pour ce dossier est en télétravail indéfini.
Je laisse ce sujet s'épanouir loin de mon agenda.
Mon baromètre émotionnel n'indique aucune perturbation.
Je ne suis pas membre du fan-club de cette problématique.
Cette nouvelle rejoint le tiroir des informations facultatives.
Mon enthousiasme est indisponible sur ce créneau.
Je n'ai pas souscrit à l'option inquiétude.
Cette information traverse mon bureau sans y élire domicile.
Mon attention dispose d'autres réservations.
Ce sujet n'a pas obtenu de créneau dans mon cerveau.
Je laisse les passions s'exprimer sans ma participation.
Ma curiosité ne fait pas partie des destinataires.
Cette affaire n'a pas déclenché mon détecteur d'urgence.
Je prends connaissance avec une neutralité olympique.
Mon café demeure prioritaire sur cette nouvelle.
Je n'ai pas de siège réservé dans ce débat.
Mes préoccupations ont refusé d'ajouter ce point à l'ordre du jour.
Cette information ne justifie pas une ride supplémentaire.
Je n'ouvre pas de dossier émotionnel sur cette question.
Ma sérénité administrative reste intacte.`,
`Mon intérêt a été dissous par décret.
Je ne consacrerai pas un centime de cortisol à cette affaire.
Le marché de ma préoccupation s'est effondré à l'ouverture.
Cette information a rencontré le vide intersidéral de mon enthousiasme.
Mes émotions ont voté l'abstention générale.
Mon souci pour cette question relève de la fiction scientifique.
L'INSEE de mon intérêt recense zéro habitant.
Mon ministère de l'indifférence vous transmet ses salutations distinguées.
Le comité Nobel de mes préoccupations a rejeté cette candidature.
Le satellite chargé de capter mon intérêt n'a détecté aucun signal.
J'enterre cette nouvelle sous trois mètres de tranquillité.
Je n'ai aucune action dans la société de vos contrariétés.
Mon engagement dans ce dossier est proche du zéro absolu.
Mon âme n'a même pas levé les yeux de son café.
Cette information a raté sa correspondance vers mon cerveau.
La banque centrale de mon enthousiasme refuse tout crédit.
Les frontières de mon royaume émotionnel sont fermées à cette affaire.
Je laisse l'univers gérer cette merveilleuse non-priorité.
Cette nouvelle n'a déplacé ni les astres ni mon trombone.
Je décline l'invitation à participer au championnat du souci.`
]
];
categories.forEach((c,i)=>c.levels.forEach((l,j)=>l.push(...extras[i][j].split('\n'))));
categories.push({id:'silence',icon:'🤫',title:'Le silence, s’il vous plaît',desc:'Traduire « Ferme ta gueule » en langage administratif, avec plus ou moins de diplomatie.',button:'Réclamer un peu de silence',levels:[
`Puis-je vous demander un instant de silence ?
Je vous remercie de me laisser terminer.
J'aimerais pouvoir poursuivre sans être interrompue.
Je vous invite à écouter la suite avant de réagir.
Pourrions-nous faire une pause dans les commentaires ?
Je vous demande de bien vouloir me laisser la parole.
Un peu de calme serait apprécié.
Je préfère que nous parlions chacun notre tour.
Je vous remercie de respecter mon temps de parole.
Pourriez-vous garder cette remarque pour plus tard ?
Laissez-moi aller au bout de mon explication, s'il vous plaît.
Je souhaiterais un moment de tranquillité.
Nous gagnerions à limiter les interventions simultanées.
Je n'ai pas besoin de commentaire supplémentaire pour l'instant.
Je vous propose de suspendre les échanges quelques instants.
Merci de me laisser me concentrer.
Je souhaiterais pouvoir entendre les autres personnes présentes.
Je vous invite à réserver votre réponse pour la fin.
Nous avons besoin de silence pour avancer.
Puis-je terminer mon propos avant votre intervention ?
Votre point de vue a été entendu, merci de nous laisser poursuivre.
Je vous demande de respecter un moment de calme.
Cette remarque n'appelle pas de développement supplémentaire.
J'aimerais disposer de quelques minutes sans interruption.
Je souhaite que vous cessiez de m'interrompre.
Nous pouvons nous écouter sans parler en même temps.
Je vais vous demander de réduire le volume de vos interventions.
Merci de suspendre vos commentaires le temps que je termine.
Je préfère traiter cette question dans le calme.
Gardons la suite de cette discussion pour un moment approprié.
Je souhaite retrouver des conditions de travail sereines.
Pour le moment, je vous demande simplement de m'écouter.
Il n'est pas nécessaire d'ajouter quoi que ce soit.
Nous pouvons marquer un temps de silence.
Je souhaiterais que cette intervention s'arrête ici.
Merci de ne pas prendre la parole avant que j'aie terminé.
Il serait utile de laisser un peu de place aux autres.
Je préfère que nous réservions la parole aux éléments nouveaux.
Je ne sollicite pas d'autres commentaires à ce stade.
Je vous remercie de respecter ma demande de calme.
Nous reprendrons la parole au moment opportun.
Puis-je bénéficier de votre attention plutôt que de votre commentaire ?
Je vous invite à faire preuve de retenue dans vos interventions.
Je souhaite avancer sans bruit de fond.
Merci de laisser cet espace de travail tranquille.
Nous avons entendu votre argument, passons à l'écoute.
Je vous propose de ne rien ajouter pour l'instant.
Je vais poursuivre, et j'aimerais le faire sans interruption.
Je vous saurais gré de limiter les apartés.
Je vous demande de faire silence, s'il vous plaît.`,
`Je propose une courte mise en veille de votre microphone naturel.
Votre argumentation peut prendre une petite pause café.
Accordons quelques RTT à vos cordes vocales.
Le silence aimerait participer à la conversation.
Je suggère de laisser les décibels se reposer.
Le service des commentaires ferme provisoirement son guichet.
Pourrions-nous passer en mode écoute active, mais vraiment active ?
Je propose de désactiver les notifications orales.
Le quota de syllabes est presque atteint.
Merci de mettre votre commentaire en brouillon.
Un petit intermède sans bande-son serait magnifique.
Votre intervention mérite désormais un point final.
Je souhaiterais profiter d'un instant sans sous-titres ni commentaires.
Le silence est une option gratuite, profitons-en.
Notre espace sonore a besoin d'être désencombré.
Je vous invite à pratiquer la ponctuation silencieuse.
Pouvons-nous offrir un peu d'oxygène à l'échange ?
Il serait temps de rendre la parole à l'ambiance.
Je propose une maintenance préventive de votre débit verbal.
Mettons les mots en salle d'attente.
Le bouton pause se trouve quelque part, cherchons-le ensemble.
Les autres participants aimeraient aussi obtenir un droit de diffusion.
Laissons votre commentaire mûrir avant publication.
Je vote pour une minute de silence non commémorative.
Notre réunion gagnerait à comporter une piste audio de moins.
Nous pouvons faire l'économie de quelques paragraphes.
Je propose un plan de sobriété verbale.
Vos prochaines phrases peuvent rester en télétravail.
Je crois que l'air a besoin de circuler entre vos mots.
Le compteur de paroles demande une remise à zéro.
Merci de ranger votre commentaire dans les dossiers à traiter ultérieurement.
Les oreilles présentes réclament un congé de courte durée.
Ce serait le moment idéal pour inaugurer un silence constructif.
Votre discours vient de recevoir son accusé de réception.
Je suggère de rendre le micro à la salle.
Les points de suspension peuvent parfois être pris au pied de la lettre.
Faisons une petite trêve acoustique.
Votre opinion peut attendre dans le hall d'accueil.
Je propose de suspendre temporairement l'émission en direct.
Le calme n'a pas encore eu son tour de parole.
Un instant de mode avion verbal nous ferait du bien.
Votre commentaire a été livré, nul besoin de renvoyer le colis.
Je vous invite à économiser votre précieuse salive.
Nous arrivons à la limite du forfait conversationnel.
Je propose une version sous-titrée, sans le son.
Mettons les interventions non essentielles en pause.
Le comité du calme demande à être entendu.
Un peu moins de bande-son faciliterait la concentration.
Les silences font aussi partie de la grammaire.
Je vous suggère de laisser cette phrase être la dernière.`,
`Je vous prie de placer votre organe de communication en chômage technique.
J'ordonne une fermeture exceptionnelle du guichet buccal.
La préfecture du silence vient de retirer votre autorisation d'émettre.
Le service de diffusion de vos pensées est momentanément suspendu.
Vos cordes vocales viennent de gagner un séjour tous frais payés au repos.
Je sollicite une grève illimitée de votre commentaire permanent.
Le haut conseil des oreilles fatiguées réclame un cessez-le-feu.
Votre émission de radio intérieure vient d'être déprogrammée.
L'Agence nationale des nuisances verbales demande une intervention.
Veuillez déposer votre prochaine phrase au vestiaire.
Le robinet des mots mérite une fermeture ferme et définitive.
Votre abonnement à la parole illimitée est résilié.
Je proclame l'état d'urgence acoustique.
Le contrôle technique de votre moulin à paroles est arrivé à échéance.
Votre monologue a dépassé la capacité de stockage de mon cerveau.
J'invite votre bouche à une retraite spirituelle silencieuse.
La commission des décibels vient de vous retirer trois points.
Les auditeurs présents demandent le remboursement de leur temps d'écoute.
Votre chaîne d'information en continu passe hors antenne.
Mon système auditif vient de déclencher le plan ORSEC.
Je demande une mise sous scellés symbolique de votre discours.
Votre prochain mot est invité à demeurer à l'état de projet.
Le festival des syllabes non sollicitées est annulé.
La république de mes oreilles suspend vos droits de diffusion.
Votre parole a atteint le plafond réglementaire de nuisances.
Le jury du silence vous invite à un stage intensif de pratique.
Merci de cesser les travaux publics dans mon canal auditif.
Votre bouche pourrait découvrir les joies de la sobriété énergétique.
La banque des mots ne vous accordera pas de découvert supplémentaire.
Je prononce une dissolution immédiate de votre orchestre verbal.
Le bouton arrêt mérite enfin une chance de briller.
Votre commentaire vient de perdre son permis de circuler.
Le ministère de la tranquillité a émis un avis de fermeture.
Je vous invite à inaugurer l'art contemporain du mutisme volontaire.
Le stade de ma patience refuse désormais les spectateurs bruyants.
Vos paroles sont en sureffectif, un plan de départs volontaires s'impose.
Le satellite de votre monologue doit rentrer dans l'atmosphère du silence.
Nous allons enfin pouvoir écouter le remarquable bruit du rien.
Je propose de classer votre débit verbal en zone protégée sans émissions.
Le syndicat des oreilles a voté à l'unanimité pour votre pause.
Même le générique de fin demande à être entendu.
Le centre de tri de mes pensées est saturé de vos livraisons.
Votre turbine à commentaires doit subir une révision complète.
Je demande la suspension de ce chantier sonore non déclaré.
La commune de Delphinie adopte un arrêté anti-monologue.
Vous êtes cordialement invitée ou invité à produire zéro décibel.
Le silence mérite sa chance de devenir votre meilleure réplique.
Le parquet des tympans ouvre une enquête pour excès de débit.
Votre flux verbal vient d'être placé en liquidation administrative.
Je vous remercie d'inaugurer dès maintenant votre magnifique réserve de silence.`
].map(s=>s.split('\n'))});
// Trois prolongements possibles par réplique : mode bonus, distinct des originales.
const tails = [
[['Nous pouvons donc avancer.','Je retiens cette orientation pour la suite.','Merci pour cette clarification.'],['Le procès-verbal peut en témoigner.','Nul besoin de convoquer une commission supplémentaire.','Le parapheur est prêt.'],['Que les archives nationales en prennent acte.','Ceci mérite une plaque commémorative près de la cafetière.','La cérémonie officielle aura lieu à la pause café.']],
[['Je vous invite à préciser votre demande.','Je vais prendre note de votre situation.','Nous allons voir comment avancer.'],['Un dossier à la fois, le café n’est pas encore froid.','Les trombones sont mobilisés.','Nous ferons de notre mieux avant la prochaine pause café.'],['Veuillez garder votre calme, les classeurs sont sous contrôle.','Les unités d’intervention Excel sont en alerte.','Aucun formulaire ne sera abandonné en cours de route.']],
[['Merci de votre compréhension.','Je vous laisse poursuivre votre journée.','Je vous remercie de respecter cette décision.'],['Le générique de fin est disponible sur demande.','Aucune prolongation n’est prévue au calendrier.','Les dossiers suivants attendent leur tour.'],['Le budget des suites éventuelles a été supprimé.','Le rideau est fermé, même côté coulisses.','Toute rediffusion est laissée à la discrétion des archives.']],
[['Je préfère consacrer mon temps à mes autres missions.','Je n’ai rien de particulier à ajouter.','Je vous laisse en apprécier les suites.'],['Mon café ne devrait pas en être perturbé.','Aucune réunion extraordinaire ne sera nécessaire.','Mon agenda s’en remettra très bien.'],['Le ministère de la sérénité ne publiera aucun communiqué.','Les satellites n’ont détecté aucune secousse émotionnelle.','Aucun trombone n’a été mobilisé pour cette opération.']],
[['Je vous remercie de votre coopération.','Nous pourrons reprendre la parole ensuite.','Cela nous permettra de poursuivre sereinement.'],['Le silence vous remercie de votre soutien.','Les oreilles présentes vous en sauront gré.','Cette mesure ne nécessite aucun formulaire.'],['Le comité des tympans vous adresse ses remerciements.','L’Agence du calme procédera à un contrôle de conformité.','Les économies de décibels seront intégralement reversées à la tranquillité publique.']]
];
categories.forEach((c,i)=>{c.remixes=c.levels.map((l,j)=>l.flatMap(p=>tails[i][j].map(t=>p+' '+t)));});
