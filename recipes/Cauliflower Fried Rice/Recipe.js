const recipeData = {"title":"Cauliflower Fried Rice","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





h = new header(`Cauliflower Fried Rice`,`Side`,`This is how you make cauliflower rice totally delicious - by making Cauliflower Fried Rice! The trick is to cook it hard and fast, just like real fried rice, and to ensure the cauliflower rice are "cooked rice size" rather than blitzed into tiny couscous-size grains. This gives it a real fried rice mouthfeel and eating experience!`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 5, 'serves');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
	i.add(1.5, ' tbsp peanut/vegetable/canola oil');
	i.add(3, ' cloves garlic<note-ref>, minced</note-ref>');
	i.add(0.5, ' onion<note-ref>, finely chopped</note-ref>');
	i.add(75, 'g ham/bacon<note-ref>, diced</note-ref>');
	i.add(1.5, ' cups frozen peas/carrots/corn<note-ref>, diced and mixed</note-ref>');
	i.add(400, 'g cauliflower rice<note-ref>, raw, Note 1</note-ref>');
	i.add(2, ' eggs<note-ref>, lightly whisked</note-ref>');
	i.add(2, ' green onions<note-ref>, finely sliced</note-ref>');


i = new ingredient('Sauce:');
	i.add(1, ' tbsp Shaoxing wine<note-ref>, Note 2</note-ref>');
	i.add(1, ' tbsp oyster sauce / hoisin');
	i.add(1.5, ' tbsp light soy sauce<note-ref>, Note 3</note-ref>');
	i.add(1, ' tsp sesame oil<note-ref>, toasted</note-ref>');

m = new method('');
	m.add('Mix all the sauce ingredients in a bowl.');
	m.add('Heat 1 tbsp oil in a large skillet over high heat.');
	m.add('Add garlic and onion, cook for 30 seconds.');
	m.add('Add ham, cook for 1 minute to release flavour.');
	m.add('Add frozen vegetables, cook 2 minutes until carrot is almost cooked. ');
	m.add('Add cauliflower and Sauce. Cook, stirring regularly, for 4 minutes until sauce is reduced and cauliflower is almost cooked - firm, tender crisp, not soft and mushy.');
	m.add('Push the cauliflower to one side of the skillet. Add &frac12; tbsp oil, let it heat up briefly, then pour in egg.');
	m.add('Leave for 10 seconds, then leisurely scramble it. Once almost cooked, mix egg through cauliflower.');
	m.add('Toss through green onions then serve immediately!');

n = new notes();
	n.add('You can make your own cauliflower rice, buy it ready made or frozen. If frozen, thaw and drain well before using. If making your own, key trick is to ensure cauliflower is grated until it’s the size of cooked rice, not tiny couscous size. Texture of cauliflower fried rice is much better when it’s rice size!');
	n.add('Mirin or Shaoxing wine is the secret that will make this dish really taste like your favourite fried rice! Substitute with Japanese cooking sake or dry sherry. ');
	n.add('<strong>Non alcoholic sub:</strong> Reduce oyster sauce to &frac12; tbsp and soy sauce to &frac12; tbsp, add &frac34; tsp chicken stock powder (granulated bouillon) into the sauce.');
	n.add('Light or all purpose soy sauce is ideal here, adds flavour without staining rice colour too much. If you only have "dark soy sauce" (will be labelled as such on the bottle) reduce to 1 tbsp. Note the your rice will be stained a dark brown colour (which actually looks very appetising!).');
	n.add('Best made fresh. it’s still pretty good the next day, but on Day 2 and beyond I find it starts getting a bit too wet for my taste. Still edible and decent though!');
	n.add('Half the carbs in the nutrition per serving is attributable to the peas, corn and carrot so they could be eliminated if you wish to make the carbs even lower. To keep some colour in it, you could toss through baby spinach instead - 1 cup raw spinach only has 1g carbs.');

n = new nutrition();
	n.energy = '144cal';
	n.protein.v = '9g';
	n.fat.v = '10g';	
	n.sfat.v = '2g';
	n.chol.v = '72mg';
	n.carbs.v = '13g';
	n.sugar.v = '3g';
	n.fibre.v = '3g';
	n.Fe.v = '1mg';
	n.Na.v = '660mg';
	n.K.v = '438mg';
	n.Ca.v = '48mg';
	n.vitA.v = '4,132IU';
	n.vitC.v = '46mg';


