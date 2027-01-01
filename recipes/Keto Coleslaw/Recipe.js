const recipeData = {"title":"Keto Coleslaw","version":"2.4.0","type":"Side","meal":["Side","Salad"],"style":["Australian"],"diet":["Keto","Low Carb"],"hero":["Cabbage"],"keyword":["No Cooker","Fast","Simple"]}

//Version 2.4.0






h = new header(`Keto Coleslaw`);
	h.add(`This easy Keto Coleslaw recipe is a low-carb, creamy, tangy, and colorful side dish. This classic cabbage salad is a staple recipe for BBQ and other meat dishes that everyone can enjoy.`);

new info('Style');

new info('Prep Time', '10 min');

new serving('Yield', 8, 'Serves');;

new info('Derivative',`My Keto Kitchen`);

i = new ingredient();
	i.add(340, 'g green cabbage','thinly sliced');
	i.add(170, 'g  red cabbage','thinly sliced');
	i.add(2, ' scallions','thinly sliced');
	i.add(0.25, ' cup fresh parsley');
	i.add(`&frac13; cup ${lnk('Keto Mayonnaise')}`);
	i.add(2, ' tbsp sour cream');
	i.add(2, ' tsp apple cider vinegar');
	i.add(2, ' tsp lemon juice');
	i.add(0.25, ' cup garlic powder');
	i.add(0.25, ' tsp salt');
	i.add(1, ' pinch pepper');

m = new method();
	m.add(`In a large mixing bowl, add the cabbages, scallions and parsley and toss together, then set aside.`);
	m.add(`In a small bowl, add the remaining ingredients and whisk until smooth.`);
	m.add(`Pour half the dressing into the salad and mix well. Continue to add the dressing as desired.`);
	m.add(`Season with additional salt and pepper to taste, serve and enjoy.`);

n = new nutrition();
	n.serve = '70g';
	n.energy.cals = 88;
	n.carbs.g = 4;
	n.protein.g = 1;
	n.fat.g = 7;
	n.sfat.g = 1;
	n.chol.mg = 5;
	n.Na.mg = 149;
	n.K.mg = 142;
	n.fibre.g = 1;
	n.sugar.g = 2;
	n.vitA.IU = 485;
	n.vitC.mg = 31.2;
	n.Ca.mg = 35;
	n.Fe.mg = 0.5;
	n.show();


