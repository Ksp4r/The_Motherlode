const recipeData = {"title":"Aki's Baked Pastitsio","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":["Nut Free"],"hero":[],"keyword":[]}

//Version 3.0.0

h = new header(`Aki's Baked Pastitsio`,`Main`);
	
i = new info('Prep Time','35 min');
	
i = new info('Cook Time','40 min');
	
i = new info('Wait Time','30 min');
	
i = new serving('Yield',8, 'Serves');
	
i = new info('Derivative','Akis Petretzikis');
	
{let i = new ingredient('For the Meat:');
	i.add(750, 'g ground beef');
	i.add(2, ' onions');
	i.add(1, ' clove garlic');
	i.add(1, ' tsp fresh thyme');
	i.add(2, ' + 2 tbsp olive oil','separated');
	i.add(1, ' tbsp sugar');
	i.add(2, ' tbsp tomato paste');
	i.add(100, 'ml red wine');
	i.add(400, 'g canned tomato');
	i.add(1, ' tsp ground cinnamon');
	i.add(2, ' beef bouillon cubes');
	i.add(2, ' bay leaves');
	i.add(0.5, ' bunch parsley','finely chopped');
	
i = new ingredient('For the Béchamel:');
	i.add(100, 'g butter');
	i.add(100, 'g plain flour');
	i.add(1000, 'ml milk');
	i.add('Salt and pepper');
	i.add(0.5, ' tsp nutmeg');
	i.add(100, 'g Gruyère','grated');
	i.add(3, ' egg yolks');
	
i = new ingredient('For the Pasta:');
	i.add(300, 'g bucatini pasta');
	i.add(30, 'ml olive oil');
	i.add(0.5, ' bunch parsley');
	i.add(0.5, ' bunch thyme');
	i.add(2, ' medium eggs','lightly beaten');
	i.add(200, 'g Feta','crumbled');
	
i = new ingredient('To Assemble:');
	i.add(50, 'g Gruyère','grated');
	
}

m = new method('Prepare the Meat:');
	m.add('In a pan, sauté the onions, 2 tbsp olive oil, sugar and thyme for 3 - 4 minutes, until the onions caramelise nicely.');
	m.add('Add the garlic and tomato paste and sauté for at least 2 minutes. <note-ref>It is important to sauté the tomato paste to give it a more intense flavor.</note-ref>');
	m.add('Add the ground meat. Break it up with a wooden spoon and brown for 4-5 minutes. <note-ref>At this point you may need to add the remaining olive oil.</note-ref>');
	m.add('Add the wine and let the alcohol evaporate.');
	m.add('Add the canned tomatoes, cinnamon, sugar, bouillon cubes and bay leaves. Turn the heat down to low and simmer for 10-20 minutes, until the sauce reduces and the ground meat is cooked. When ready, remove from heat, discard the bay leaves and set aside until needed.');
	
m = new method('Prepare the Béchamel:');
	m.add('Heat the butter in a pot over medium heat. As soon as it melts, <note-ref>do not let it burn,</note-ref> add the flour. Beat with a hand whisk and sauté the for a few minutes. <note-ref>Scrape down the sides of the pot to release any flour, so it doesn’t burn.</note-ref>');
	m.add('Add the milk, in small batches, whisking continuously so that no lumps form in the mixture. <note-ref>The mixture will be quite thick at first. You need to be persistent and patient. As you add more and more of the milk, you will see how the béchamel sauce will start to become nice and creamy.</note-ref>');
	m.add('When the béchamel sauce starts to thicken, you have to be very careful not to let it burn on the bottom. Whisk continuously to avoid this. When ready, remove from heat and add salt, pepper, nutmeg and the grated gruyère.');
	m.add('Add the egg yolks and whisk to incorporate. Set aside until needed.');
	
m = new method('Prepare the Pasta:');
	m.add('Add the pasta to a pot full of salted water. Boil 1 - 2 minutes less than the instructions on the box. <note-ref>They need to be al dente because they will cook further in the oven, so do not overcook.</note-ref>');
	m.add('Brush a 25 x 35cm baking pan with olive oil. When the pasta is ready, drain and spread in the baking pan.');
	m.add('Add the eggs, thyme, parsley and feta cheese. Season to taste and set aside until needed.');
	
m = new method('Asseble and Bake:');
	m.add('Preheat the oven to 180&deg;C. Add a ladleful of the béchamel sauce to the meat. Mix until completely incorporated. <note-ref>The béchamel sauce will make the ground meat mixture hold together better when serving.</note-ref>');
	m.add('Spread the ground meat mixture over the pasta in the baking pan. Pour the remaining béchamel sauce over the ground meat.');
	m.add('Sprinkle the grated gruyère over the top. <note-ref>You can also add some small cubes of butter.</note-ref> Bake for 40 minutes or until the béchamel turns golden brown.');
	
n = new nutrition();
	n.serve = 250;
	n.energy.cals = 865;
	n.fat.g = 55;
	n.sfat.g = 26;
	n.carbs.g = 47;
	n.sugar.g = 15;
	n.protein.g = 41;
	n.fibre.g = 4.5;
	n.Na.mg = 1.7;
n.show();
	


