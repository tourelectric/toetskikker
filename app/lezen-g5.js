/* Toetskikker groep 5: korte leesteksten voor kinderen van 8 en 9, met vragen over de hoofdgedachte,
   verwijswoorden, woordbetekenis, volgorde, conclusies en het doel van de tekst. Alles is zelf geschreven.
   Het eerste antwoord bij elke vraag is het goede; de app husselt de antwoorden zelf. */
(function(){
const C=window.TK_CONTENT;if(!C)return;C.lezen=C.lezen||[];
const add=(t,p,q)=>C.lezen.push({t,p,q,nv:1,g5:true});
const H='hoofdgedachte',V='verwijswoord',W='woordbetekenis',K='conclusie',F='feitmening',D='tekstdoel',O='volgorde';
const hg=(a,b,c,d)=>[H,'Waar gaat de tekst vooral over?',[a,b,c,d],'Kijk waar bijna alle zinnen over gaan. Dat is de hoofdgedachte.'];

add('De bever','De bever is een dier dat in en bij het water leeft. Hij heeft grote voortanden. Daarmee knaagt hij aan bomen tot ze omvallen. Van de takken maakt de bever een burcht. Dat is zijn huis. De ingang zit onder water. Zo kunnen vijanden er niet makkelijk in. Een bever kan lang onder water blijven. Zijn staart gebruikt hij als roer.',[
 hg('Over een dier dat bij het water woont en een burcht bouwt','Over bomen die omvallen','Over vijanden van de bever','Over zwemmen in een rivier'),
 [V,'"Daarmee knaagt hij aan bomen." Wat is "daarmee"?',['Met de grote voortanden','Met de staart','Met de burcht','Met het water'],'"Daarmee" verwijst terug naar de zin ervoor: de grote voortanden.'],
 [W,'Wat is een burcht?',['Een huis van de bever','Een soort boom','Een diep stuk water','Een vijand'],'In de tekst staat: "Dat is zijn huis."'],
 [K,'Waarom zit de ingang van de burcht onder water?',['Zo komen vijanden er niet makkelijk in','Omdat de bever graag nat is','Omdat het hout dan sneller droogt','Omdat de bever niet kan lopen'],'De tekst zegt: "Zo kunnen vijanden er niet makkelijk in."']
]);

add('Mijn eerste zwemles','Vanmiddag had ik mijn eerste zwemles. Eerst vond ik het eng. Het water was diep en koud. De juf zei: "Je mag het rustig doen." Ik hield me vast aan de rand. Daarna deed ik mijn gezicht in het water. Dat ging goed! Aan het eind mocht ik van de juf een keer zonder hulp zwemmen. Ik zwom wel vijf meter. Trots rende ik naar mama.',[
 [O,'Wat deed de schrijver als eerste in het water?',['Zich vasthouden aan de rand','Zonder hulp zwemmen','Naar mama rennen','Het gezicht in het water doen'],'Eerst hield hij zich vast aan de rand. Daarna deed hij zijn gezicht in het water.'],
 [V,'"Dat ging goed!" Waar gaat het over?',['Het gezicht in het water doen','De rand van het bad','De juf','Het koude water'],'De zin ervoor vertelt dat hij zijn gezicht in het water deed. "Dat" wijst daarnaar.'],
 [K,'Hoe voelde de schrijver zich aan het eind?',['Trots','Boos','Bang','Verdrietig'],'Aan het eind staat: "Trots rende ik naar mama."'],
 hg('Over een kind dat eng vindt om te zwemmen maar het toch leert','Over een juf die boos is','Over een koud zwembad','Over mama die wacht')
]);

add('Waarom slapen we?','Elke nacht gaan we slapen. Dat is nodig, want ons lichaam rust dan uit. Terwijl je slaapt, groeit je lichaam. Ook je hersenen hebben rust nodig. Ze ordenen alles wat je overdag hebt geleerd. Kinderen van 8 en 9 jaar hebben ongeveer tien uur slaap nodig. Als je te weinig slaapt, ben je de volgende dag moe en kun je je minder goed concentreren.',[
 hg('Over waarom slapen goed is voor je lichaam en hersenen','Over wat je overdag leert','Over hoe groot kinderen zijn','Over bedden in een huis'),
 [F,'Welke zin is een feit?',['Kinderen van 8 en 9 jaar hebben ongeveer tien uur slaap nodig.','Slapen is het leukste wat er is.','Een bed hoort altijd groot te zijn.','Wie slaapt, droomt altijd mooi.'],'Een feit kun je controleren. De andere zinnen zijn meningen.'],
 [V,'"Ze ordenen alles wat je overdag hebt geleerd." Wie zijn "ze"?',['De hersenen','De kinderen','De nachten','De lichamen'],'In de zin ervoor staat: "Ook je hersenen hebben rust nodig."'],
 [K,'Wat gebeurt er als je te weinig slaapt?',['Je bent de volgende dag moe','Je groeit sneller','Je leert meer','Je hebt meer energie'],'De tekst zegt dat je dan moe bent en je minder goed kunt concentreren.']
]);

add('Een nieuwe fiets','Lotte krijgt voor haar verjaardag een nieuwe fiets. Hij is knalrood en heeft een mandje voorop. Papa heeft hem in de schuur verstopt. Lotte mag hem na het ontbijt uitproberen. Eerst moet ze haar helm opzetten. Dan stapt ze op en trapt ze weg. Het gaat een beetje wiebelig, maar al snel rijdt ze de hele straat door. Haar vriendin Noor rent lachend mee.',[
 [O,'Wat doet Lotte als eerste?',['Haar helm opzetten','Haar vriendin roepen','De straat door rijden','Het mandje bekijken'],'In de tekst staat: "Eerst moet ze haar helm opzetten."'],
 [V,'"Hij is knalrood." Wie of wat is "hij"?',['De fiets','Papa','De schuur','Het mandje'],'De zin ervoor gaat over de nieuwe fiets.'],
 [W,'Wat betekent "wiebelig"?',['Een beetje heen en weer schommelend','Heel hard','Heel zacht','Stil en kalm'],'Als je wiebelig fietst, schommel je een beetje heen en weer.'],
 hg('Over een meisje dat een nieuwe fiets krijgt en gaat fietsen','Over papa in de schuur','Over een helm','Over een verjaardagstaart')
]);

add('Regenwormen','Regenwormen leven onder de grond. Ze hebben geen ogen en geen poten. Toch kunnen ze goed bewegen. Ze krimpen en rekken hun lichaam uit. Daarmee kruipen ze door de aarde. Regenwormen eten dode bladeren. Wat ze achterlaten, is goede mest voor planten. Daarom zijn tuinders blij met wormen. Na een regenbui komen ze soms boven de grond. Dan zie je ze op het pad liggen.',[
 hg('Over regenwormen en wat ze doen','Over tuinders met een tuin','Over regenbuien in de zomer','Over planten en bloemen'),
 [W,'Wat is mest?',['Iets waar planten goed van groeien','Een soort worm','Een berg bladeren','Een pad in de tuin'],'In de tekst staat dat wat de wormen achterlaten goed is voor planten.'],
 [V,'"Daarmee kruipen ze door de aarde." Wat is "daarmee"?',['Met hun lichaam dat krimpt en rekt','Met hun poten','Met hun ogen','Met de regen'],'"Daarmee" verwijst naar het krimpen en rekken van het lichaam.'],
 [K,'Waarom zijn tuinders blij met wormen?',['Hun mest is goed voor planten','Wormen zijn mooi','Wormen maken geluid','Wormen eten onkruid'],'De tekst zegt: wat ze achterlaten is goede mest voor planten.']
]);

add('De schoolreis','Morgen gaat groep 5 op schoolreis naar de dierentuin. Iedereen moet om half negen op school zijn. Neem een lunchpakket en een drinkfles mee. Kleed je warm aan, want het kan koud zijn. Vergeet je rugzak niet. Geld voor snoep hoef je niet mee te nemen. De bus vertrekt om negen uur. Rond drie uur zijn we weer terug op school. Tot morgen!',[
 [D,'Waarom is dit briefje geschreven?',['Om te vertellen wat de kinderen morgen moeten meenemen en doen','Om een verhaal te vertellen','Om te laten lachen','Om een dier te beschrijven'],'Het briefje geeft informatie en zegt wat kinderen moeten doen.'],
 [O,'Hoe laat vertrekt de bus?',['Om negen uur','Om half negen','Om drie uur','Om tien uur'],'In de tekst staat: "De bus vertrekt om negen uur."'],
 [K,'Welke dingen moet je meenemen?',['Een lunchpakket en een drinkfles','Snoep en geld','Een speelgoedauto','Een regenpak en laarzen'],'De tekst noemt een lunchpakket, een drinkfles en een rugzak. Snoepgeld hoeft niet.'],
 hg('Over wat groep 5 morgen moet doen en meenemen voor de schoolreis','Over dieren in de dierentuin','Over snoep kopen','Over een busreis naar het strand')
]);

add('De ijsvogel','De ijsvogel is een kleine blauwe vogel. Hij woont bij schoon, helder water. Zijn veren glanzen als edelstenen. De ijsvogel duikt vanaf een tak het water in. Hij vangt kleine visjes met zijn lange snavel. Zijn nest maakt hij niet in een boom, maar in een gat in de oever. Het is een schuwe vogel. Meestal zie je hem alleen als een blauwe flits langs het water.',[
 hg('Over een kleine blauwe vogel die vist bij het water','Over bomen langs de rivier','Over een groot vissersschip','Over het weer bij het water'),
 [W,'Wat betekent "schuw"?',['Bang voor mensen en snel weg','Heel groot','Erg luid','Heel nieuwsgierig'],'Je ziet de ijsvogel meestal alleen als een flits. Dus hij is schuw: snel weg als iemand komt.'],
 [V,'"Zijn veren glanzen als edelstenen." Wie is "zijn"?',['De ijsvogel','De tak','Het water','De oever'],'In de zin ervoor gaat het over de ijsvogel.'],
 [F,'Welke zin is een mening?',['Zijn veren zijn het mooist van alle vogels.','De ijsvogel is een kleine blauwe vogel.','Hij vangt kleine visjes.','Hij maakt een nest in de oever.'],'"Het mooist" is wat iemand vindt. Dat is een mening. De andere zinnen zijn feiten.']
]);

add('Een regenachtige zondag','Het regent al de hele dag. Sem en zijn zusje Mila kunnen niet naar buiten. Ze hebben geen zin om te lezen. Dan bedenkt Sem iets. Hij pakt een paar dekens en stoelen. Samen bouwen ze een hut in de kamer. Mila pakt zaklampen en een bak koekjes. In de hut spelen ze een spel met kaarten. Als mama komt kijken, zegt ze: "Wat een mooie hut!" Eigenlijk is de regen helemaal niet erg.',[
 [O,'Wat gebeurt er eerst?',['Sem pakt dekens en stoelen','Mila pakt zaklampen','Mama komt kijken','Ze spelen een kaartspel'],'Eerst pakt Sem dekens en stoelen. Dan bouwen ze de hut.'],
 [V,'"Ze hebben geen zin om te lezen." Wie zijn "ze"?',['Sem en Mila','Mama en papa','De dekens','De koekjes'],'In de zin ervoor staan Sem en zijn zusje Mila.'],
 [K,'Hoe voelen Sem en Mila zich aan het eind?',['Blij, ze hebben het leuk','Verveeld','Boos','Moe'],'Aan het eind staat dat de regen helemaal niet erg is. Ze hebben het dus leuk.'],
 hg('Over twee kinderen die bij regen een hut bouwen','Over regen op zondag','Over mama die kookt','Over een kaartspel kopen')
]);
})();
