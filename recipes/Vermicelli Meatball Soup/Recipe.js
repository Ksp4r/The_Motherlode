const recipeData = {"title":"Vermicelli Meatball Soup","version":"2.3.1","type":"Main","meal":["Main","Soup"],"style":[],"diet":["Nut Free"],"hero":["Chicken Mince","Pork Mince"],"keyword":[]}

//Version 2.3.1






h = new header(`Vermicelli Meatball Soup`,`Main`);
	h.add('Tasty pork or chicken meatballs are perfectly at home in a stock with noodles.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Australian Good Food');

i = new ingredient('');
	i.add(500, 'g lean pork / chicken mince');
	i.add(40, 'g parmesan','grated, extra to serve');
	i.add(35, 'g fresh breadcrumbs');
	i.add(1, ' onion','grated');
	i.add(1, ' cup flat leaf parsley','chopped');
	i.add(2, ' cloves garlic','crushed');
	i.add(0.25, ' tsp dried chilli flakes');
	i.add(1, ' tbsp olive oil');
	i.add(750, 'ml salt reduced shicken stock');
	i.add(100, 'g vermicelli egg noodles','roughly broken');
	i.add(1, ' cup water');

m = new method('');
	m.add('Mix mince, parmesan, breadcrumbs, onion, half the parsley, garlic and chilli in a bowl. Using wet hands, shape into small balls.');
	m.add('Heat oil in a large, deep frying pan on medium high. Cook the meatballs, turning, for 4 - 5 minutes, until browned. Drain on paper towel.');
	m.add('Place stock and water in a large saucepan on high and bring to a simmer. Add vermicelli and meatballs. Reduce to medium and simmer for 3 - 5 minutes, until vermicelli is just tender. Stir through remaining parsley. serve with extra parmesan.');

n = new notes();
	n.add('Make it a Vermicelli & Meatball Salad:');
	n.sub('Heat oil in a pan on medium. Cook meatballs for 8 minutes, until cooked through.');
	n.sub('Prepare vermicelli according to packet directions.');
	n.sub('Omit stock and combine 2 tbsp olive oil, 1 tbsp lemon juice and 1 crushed clove of garlic. Season.');
	n.sub('Combine meatballs, vermicelli, dressing and 1 cup chopped parsley.');

n = new nutrition();
	n.energy.kJ = 1910;
	n.protein.g = 37;
	n.fat.g = 22;
	n.sfat.g = 8;
	n.carbs.g = 26;
	n.sugar.g = 2;
	n.fibre.g = 3;
	n.Na.mg = 935;
n.show();


