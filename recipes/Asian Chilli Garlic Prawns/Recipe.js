const recipeData = {"title":"Asian Chilli Garlic Prawns","version":"2.3.1","type":"Main","meal":["Main","Seafood"],"style":[],"diet":[],"hero":["Prawns","Chilli"],"keyword":[]}

//Version 2.3.1






h = new header(`Asian Chilli Garlic Prawns`,`Main`);
	h.add('Juicy prawns / shrimp in a sweet sticky, spicy, garlicky sauce. A quick dinner that tastes like a homemade Chilli Jam stir fry you get at modern Thai restaurants! Spice level - this is quite spicy!');
	
i = new serving('Yield', 4, 'Serves');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('');
	i.add(500, 'g raw prawns / shrimp','peeled and deveined, note 1');
	i.add(1.5, ' tbsp vegetable / canola oil');
	i.add(1, ' tsp sesame oil','toasted, note 2');
	i.add(3, ' cloves garlic','very finely minced');
	i.add(2, ' tsp ginger','optional, grated or finely minced');
	i.add(1, ' tsp chilli flakes','note 3');
	i.add(0.5, ' cup water');
	i.add(3, ' tbsp Sriracha');
	i.add(2, ' tsp light / all-purpose soy sauce');
	i.add(3, ' tbsp brown sugar','or white');
	
i = new ingredient('Garnish: ','(optional)');
	i.add('Sesame seeds');
	i.add('Green onions','finely chopped');
	i.add('Red chillies','finely chopped');
	
m = new method('');
	m.add('Heat oil in a large skillet over high heat. Add half the prawns and sear for about 45 seconds on each side until golden, then remove into bowl. Repeat with the rest of the prawns.');
	m.add('Remove skillet from stove to cool down slightly, turn down to medium. Return skillet to stove, heat sesame oil. ');
	m.add('Add garlic, ginger and chilli flakes. Cook until garlic turns golden.');
	m.add('Add water then Sriracha, soy sauce and sugar. Stir, increase heat to medium high, and let it simmer for 3 minutes or until the sauce starts to thicken to a thin syrup consistency.');
	m.add('Return prawns into skillet and toss to coat in sauce and reheat. Cook for 1 - 2 minutes until sauce is reduced and coats the prawns nicely.');
	m.add('Garnish with sesame seeds, fresh chilli and shallots. Serve with rice to soak up the awesome sauce! <note-ref>Low carb, low cal option, try ' + lnk('Cauliflower Rice','Cauliflower Rice.') + '</note-ref>');
	
n = new notes();
	n.add('If using frozen prawns (which I do), thaw completely and pat with paper towels to remove excess water. The prawns are raw, they might look cooked because they’re a pink variety!');
	n.add('Toasted Sesame Oil is brown and has a stronger sesame flavour than untoasted sesame oil which is yellow. In Australia, toasted is the norm - it is harder to find untoasted. Will work fine with untoasted sesame oil, just slightly less sesame flavour!');
	n.add('Adjust spiciness to taste with chilli flakes not Sriracha because the sauce needs the vinegar in the Sriracha.');
	n.write('You could also use a jar of minced chilli or chilli paste but do not try to saute it with the garlic because it will spit everywhere! Stir it in when you add the water.');
	n.add('<strong>Non-spicy version:</strong> Skip the chilli flakes and sriracha, add the following Yes we need all these to make up for skipping the sriracha!');
	n.sub('2 tbsp ketchup');
	n.sub('1 tbsp rice vinegar (or even cider vinegar!)');
	n.sub('1 tbsp Shaoxing wine OR Mirin (reduce sugar by &frac12; tbsp) OR 2 tbsp low sodium chicken broth .');
	n.prawns();
	
n = new nutrition();
	n.serve = 194;
	n.energy.cals = 410;
	n.carbs.g = 20;
	n.protein.g = 52;
	n.fat.g = 12;
	n.sfat.g = 6;
	n.chol.mg = 630;
	n.Na.mg = 2800;
	n.K.mg = 270;
	n.sugar.g = 17;
	n.vitA.IU = 30;
	n.vitC.mg = 26.2;
	n.Ca.mg = 386;
	n.Fe.mg = 5.7;
n.show();
	


