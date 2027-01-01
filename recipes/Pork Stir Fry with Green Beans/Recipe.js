const recipeData = {"title":"Pork Stir Fry with Green Beans","version":"2.4.0","type":"Main","meal":["Main"],"style":["Japanese"],"diet":["Lactose Free"],"hero":["Pork Mince"],"keyword":[]}

//Version 2.4.0






h = new header(`Pork Stir Fry with Green Beans`,`Main`);
	h.add('A simplified version of the popular Szechuan Stir Fried Green Beans with Minced Pork - same flavour punch but made with everyday ingredients. Has intense flavour so you won’t miss the sauciness of usual stir fries. Mix it up with rice and eat with a spoon - forget chopsticks! ');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '5 min');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(300, 'g green beans','ends trimmed, choped 2.5cm, note 1');
	i.add(220, 'g pork mince','or chicken / turkey / beef');
	i.add(0.5, ' cup onion','finely chopped');
	i.add(2, ' cloves garlic','finely chopped, note 2');
	i.add(2, ' tsp ginger','finely chopped','note 2');
	i.add(1.5, ' + 1 tbsp peanut oil','separated, or vegetable / canola oil');
	i.add(1, ' large red chilli','sliced, to garnish');

i = new ingredient('For the Sauce:');
	i.add(1, ' tbsp dark soy sauce','note 3');
	i.add(1, ' tbsp Shaoxing wine','note 4');
	i.add(1, ' tsp sugar');
	i.add(1.5, ' tsp Chilli garlic sauce','note 5');

m = new method();
	m.add('Mix Sauce ingredients in a bowl.');
	m.add('Heat 1&frac12; tbsp oil in a heavy based skillet over high heat until smoking. Add beans and spread out to cover base. After 1 minute quickly stir, spread out, then cook for 30 seconds. Cook for 1 minute, stirring halfway through, until beans are charred but tender crisp. <note-ref>Not withered and floppy.</note-ref> Remove into bowl.');
	m.add('Reduce heat to medium high. Add the remaining oil, onion, then garlic and ginger. Cook for 1 minute until edges of onion are golden.');
	m.add('Raise the heat to high. Add pork and cook, breaking it up as you go, for 2 minutes until the pork is cooked through.');
	m.add('Add the Sauce and cook for 30 seconds, then add beans and stir for another 30 seconds.');
	m.add('Serve over rice, garnished with slices of large red chilli. Mix the pork into the rice then eat it with a spoon. <note-ref>Forget chopsticks for this one!</note-ref> For a low carb, low cal option, try ' + lnk('Cauliflower Rice'));

n = new notes();
	n.add('If using frozen beans, thaw and drain away excess water, and pat dry. If the bean is too soggy, you will struggle to get the char.');
	n.add('Chopping rather than mincing garlic and ginger stop them from sticking and burning on the extremely hot skillet. Good general tip for stir fries!');
	n.soySauce();
	n.shaoxing();
	n.add('Chilli Garlic Sauce is readily available in large supermarkets. It’s not "blow your head off" spicy, so feel free to increase it (stick your finger in the Sauce for a taste). It can be substituted with sriracha, sambal oelak or any hot sauce that has a bit of a vinegary taste (eg Frank’s) but you’ll need to adjust the quantity depending on the spiciness of what you use.');
	n.add('Frozen cooked white rice is a quick-meal life saver. A very Asian thing to do, all my relatives in Japan do it! Cook rice of choice as you usually do, including resting it for 10 minutes (never skip this!). While the rice is still warm, cling wrap into serving size portions, put it in plastic bags or containers, then freeze. To reheat, place in a bowl (frozen), sprinkle with water, cover with cling wrap then microwave until warm (1 serving = about 2&frac12; minutes from frozen). Let stand in microwave for 2 minutes (the extra steaming helps remoisten the rice) and serve!');

n = new nutrition();
	n.serve = '199g (excl. rice)'
	n.energy.cals = 368;
	n.fat.g = 27;
	n.sfat.g = 7.6;
	n.chol.mg = 69;
	n.Na.mg = 348;
	n.K.mg = 448;
	n.carbs.g = 11;
	n.fibre.g = 3.3;
	n.sugar.g = 5.1;
	n.protein.g = 21;
	n.vitA.IU = 1150;
	n.vitC.mg = 15.3;
	n.Ca.mg = 65;
	n.Fe.mg = 1.71;
n.show();


