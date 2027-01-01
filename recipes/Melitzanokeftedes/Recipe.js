const recipeData = {"title":"Melitzanokeftedes","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Vegetarian"],"hero":["Eggplant","Cheese","Tomato"],"keyword":[]}

//Version 2.3.1






h = new header(`Melitzanokeftedes`,`Main`);
	h.add('These Greek-style eggplant “meatballs” are completely vegetarian. In Greek, they’re known as melitzanokeftedes and are usually served as an appetizer with some creamy tzatziki sauce. These are so good that I decided to turn them into a meal with some quick homemade marinara sauce and feta cheese and named it Eggplant Saganaki. The eggplant saganaki can be served with toasted bread to soak up the delicious sauce and a side salad for a fabulous vegetarian dinner.');

i = new serving('Yield', 25, 'Meatballs');

i = new info('Derivative','Dimitra’s Dishes');

i = new ingredient();
	i.add(1.5, ' cups Panko breadcrumbs');
	i.add('Vegetable oil','for frying');
	i.add('Feta cheese','crumbled, to garnish');
	
i = new ingredient('For the meatballs:');
	i.add(680, 'g eggplant','whole');
	i.add(1/3, ' cup parmesan','Shredded');
	i.add(1, ' clove garlic','grated');
	i.add(1.5, ' tsp salt');
	i.add('Freshly ground black pepper','to taste');
	i.add(2, ' tbsp fresh parsley','chopped');
	i.add(2, ' tbsp fresh mint','chopped');
	i.add(3, ' scallions','thinly sliced');
	i.add(1, ' egg','beaten');
	i.add(1, ' pinch chilli flakes','optional');

i = new ingredient('For the Tomato Sauce:');
	i.add(850, 'g tomato passata');
	i.add('Salt and pepper','to taste');
	i.add(0.5, ' tsp sugar','or honey');
	i.add(1, ' pinch chilli flakes');
	i.add(1, ' tsp dried basil');
	i.add(1, ' tsp dried oregano');
	i.add(1, ' tsp garlic powder');
	i.add(3, ' tbsp olive oil');
	
m = new method();
	m.add('Preheat the oven to 200&deg;C.');
	m.add('Place the eggplant on a baking tray and pierce them all over with a fork. Brush the skin lightly with olive oil and bake on the center rack for 30 - 40 minutes or until soft. Set aside to cool for 15 minutes.');
	m.add('Scoop out all the eggplant flesh, roughly chop it and place in a large mixing bowl. Add all the meatball ingredients, except the egg, and mix well. Adjust seasoning to taste, then add the egg and mix well.');
	m.add('Roll the mixture into golf ball-sized meatballs and set in a plate.');
	m.add('Heat oil over a medium high heat until very hot. Place about a cup of breadcrumbs in a shallow bowl and roll the meatballs until coated.');
	m.add('Fry a few meatballs at a time for 4 - 5 minutes until golden all around. <note-ref>Don’t fry too many at once otherwise the oil’s temperature will drop and the meatballs will become soggy.</note-ref>');
	m.add('Place the meatballs on a tray lined with paper towels to drain the excess oil. Serve with Tzatziki and marinara sauce as an appetizer.');
	
m = new method('For Eggplant Saganaki:');
	m.add('Preheat a broiler. Combine the sauce ingredients in a pot or skillet and cook over medium heat for 8 minutes until thick and reduced. Adjust the seasoning to taste.',1);
	m.add('Place the eggplant meatballs in the sauce and add the feta in between.');
	m.add('Broil on the center rack for 4 minutes. Flip the meatballs over and broil for a further 4 minutes. Serve with toasted bread.');

n = new notes();
	n.add('The eggplant mixture can be formed into patties (one-quarter cup), then coated in breadcrumbs and baked for 25-30 minutes or until golden.');

n = new nutrition();


