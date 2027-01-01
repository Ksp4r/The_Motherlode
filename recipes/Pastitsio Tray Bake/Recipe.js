const recipeData = {"title":"Pastitsio Tray Bake","version":"3.0.0","type":"Main","meal":["Main","Pasta"],"style":["Greek"],"diet":["Nut Free"],"hero":["Beef Mince"],"keyword":[]}

//Version 3.0.0






h = new header(`Pastitsio Tray Bake`,`Main`);
	h.add('When I think about a dinner-party, this Greek comfort pasta bake is always part of the menu. In Greek households, pastitsio is a must-have when having guests over. The layers of pasta, meat sauce, cheese, and creamy bechamel sauce go together so well. The kids usually flock to the side of the table that this tray is sitting on and in the blink of an eye, it’s all gone.');

i = new serving('Yield', 12,  'serves');

i = new info('Derivative','Dimitra’s Dishes');

i = new ingredient();
	i.add(500, 'g pastitsio noodles','or penne pasta');
	i.add(230, 'g Parmesan / Gruyère','shredded');
	i.add(57, 'g unsalted butter','diced');
i = new ingredient('Béchamel Sauce:');
	i.add(5, ' cups milk');
	i.add(0.75, ' cup olive oil');
	i.add(0.75, ' cup plain flour');
	i.add('Salt and pepper','to taste');
	i.add(0.25, ' tsp nutmeg');
	i.add(1, ' cup parmesan');
	i.add(2, ' eggs');
	i.add(2, ' egg yolks');
i = new ingredient('Meat Sauce:');
	i.add(1000, 'g lean beef mince');
	i.add(1, ' large onion','finely chopped');
	i.add(1/3, ' cup olive oil');
	i.add(6, ' cloves garlic','grated');
	i.add(900, 'g tomato passata');
	i.add(1, ' cup water');
	i.add(1, ' tsp dried oregano');
	i.add(2, ' bay leaves');
	i.add('Salt and pepper','to taste');
	i.add(0.25, ' tsp chilli flakes','optional');
	i.add(4, ' tbsp fresh parsley','chopped');


m = new method('Prepare the Meat Sauce:');
	m.add('Preheat the oven to 190&deg;C. ');
	m.add('Combine the chopped onion and olive oil in a medium saucepan. Cook over medium heat for about 8 minutes or until soft and golden.');
	m.add('Add the garlic and warm through 30 seconds. Add the ground beef and cook it over medium-high heat for 7-8 minutes.');
	m.add('Add the crushed tomatoes, salt, pepper, Bay leaves, chilli flakes, and oregano and mix to combine.');
	m.add('Add the water, bring to a boil then reduce the heat to medium-high. Cook for 15 minutes or until the sauce thickens.');
	m.add('Taste and adjust the seasoning if needed. Add the parsley and mix together.');
	
m = new method('Prepare the Pasta & Assemble:');
	m.add('Boil the pasta until al dente, drain, and place in a 22.5 x 32.5 x 7.5cm baking tray. <note-ref>You may also make this in a larger tray for a thinner pasta bake.</note-ref>');
	m.add('Add the butter to the pasta, season lightly with salt and add &frac13; of the Parmesan cheese and mix well.');
	m.add('Add 1 cup of the meat sauce and mix it with the pasta. Pour the remaining meat sauce over the pasta and spread it on top to create an even layer. Sprinkle half of the remaining Parmesan cheese on top.');
	
m = new method('Prepare the Béchamel & Bake:');
	m.add('Heat the oil in a saucepan over medium heat. Add the flour. Whisk well while cooking for few minutes until toasted.');
	m.add('Add the milk in 2 batches and whisk together to keep it creamy. Season with salt, pepper, and nutmeg.');
	m.add('Cook until it comes to a boil. <note-ref>Keep the sauce on the thinner side as it will thicken more as it bakes in the oven.</note-ref> Remove from heat.');
	m.add('Whisk the eggs together in a bowl. Add some of the hot milk mixture into the eggs and whisk to temper them so that they don’t scramble when added to the cream sauce.');
	m.add('Add the eggs to the sauce and whisk well. Add the parmesan cheese and mix to combine.');
	m.add('Pour the bechamel sauce over the meat sauce layer and sprinkle with the remaining Parmesan cheese.');
	m.add('Bake on the center rack of the oven for 45 minutes or until the sauce is golden brown.');
	m.add('Remove from the oven and set aside at room temperature for at least 45 minutes so that it can cool a bit and set. <note-ref>Cutting it before it sets will make the pieces fall apart.</note-ref>');

m = new method(':');
	m.add('Store leftovers in an airtight container in the refrigerator for up to 5 days. Reheat in the oven, covered with foil until warmed through.');
	m.add('To freeze, assemble the pastitsio and allow it to cool to room temperature. Wrap with plastic and store in the freezer for up to 2 months. When ready to bake, thaw it overnight in the refrigerator then, bake as per the recipe. It will take an additional 15 minutes to be ready.');


