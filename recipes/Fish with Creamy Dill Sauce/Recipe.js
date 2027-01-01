const recipeData = {"title":"Fish with Creamy Dill Sauce","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Fish with Creamy Dill Sauce`,`Main`);
	h.add('A fantastic quick meal! Dill Sauce is refreshing, rather than heavy as many "creamy" sauces can be, because it is made with sour cream. The slight acidity is a great pairing with salmon or trout which are quite rich and oily.');
	
i = new info('Prep Time', '10 min');
	
i = new info('Cook Time', '5 min');
	
i = new serving('Yield', 4, 'Serves');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('Fish:');
	i.add(0.5, ' - 1 tbsp oil');
	i.add(4, ' salmon / trout fillets');
	i.add(125, 'g each');
	i.add('Salt and pepper');
	
i = new ingredient('Dill Sauce:');
	i.add(0.75, ' cup sour cream','note 1');
	i.add(2, ' tsp Dijon / hot English mustard','note 2');
	i.add(1, ' clove garlic','minced');
	i.add(2.5, ' tbsp fresh dill','finely chopped');
	i.add(1, ' tsp lemon zest');
	i.add(1, ' - 2 tbsp lemon juice');
	i.add(2, ' tbsp milk','or olive oil, for richness');
	i.add(0.25, ' - &frac12; tsp salt');
	i.add(0.5, ' tsp sugar');
	
i = new ingredient('Garnish: ','(optional)');
	i.add('Fresh dill');
	i.add('Lemon wedges');
	
m = new method('');
	m.add('Mix the Dill Sauce ingredients together. <note-ref>Mix well to loosen the sour cream.</note-ref> Adjust consistency with milk and tartness with lemon juice. Set aside for 20 min if you can.');
	m.add('Pat fish dry with paper towel. Sprinkle with salt and pepper.');
	m.add('Heat oil in skillet over medium high heat. Place fish in skillet skin side down. Cook for 2 minutes, then flip and cook the other side for 1&frac12; minutes.');
	m.add('Remove from skillet onto serving plates. Serve with Dill Sauce on the side, garnished with fresh dill and lemon wedges.');
	
n = new notes();
	n.add('You could use Greek Yoghurt instead of sour cream. It is slightly more tangy and low fat tends to be less creamy.');
	n.add('I like to use hot English mustard for a little kick. Alternatively you could use Dijon mustard + horseradish cream.');
	n.add('If you use low fat rather than full fat sour cream, it reduces to 369 calories.');
	
n = new nutrition();
	n.serve = '208g';
	n.energy = '397cal';
	n.fat.v = '22.8g';
	n.sfat.v = '7.6g';
	n.chol.v = '129mg';
	n.Na.v = '305mg';
	n.K.v = '832mg';
	n.carbs.v = '4.2g';
	n.sugar.v = '1.1g';
	n.protein.v = '42g';
	n.vitA.rdi = '9%';
	n.vitC.rdi = '7%';
	n.Ca.rdi = '17%';
	n.Fe.rdi = '22%';
n.show();
	


