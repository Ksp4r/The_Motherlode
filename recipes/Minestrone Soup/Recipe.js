const recipeData = {"title":"Minestrone Soup","version":"2.3.1","type":"Main","meal":["Main","Soup"],"style":[],"diet":["Nut Free","Gluten Free"],"hero":["Mixed Vegetable"],"keyword":["All in One"]}

//Version 2.3.1






h = new header(`Minestrone Soup`,`Main`);
	h.add('The heartiest of all chunky soups, filled with anything your heart desires! While the add ins are endlessly customisable, stick with the soup broth recipe because i’ve made it extra tasty.');

i = new info('Prep Time','20 min');

i = new info('Cook Time','45 min');

i = new serving('Yield', 5, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(1, ' tbsp olive oil');
	i.add(150, 'g bacon','finely chopped');
	i.add(1, ' onion','chopped');
	i.add(2, ' cloves garlic','minced');
	i.add(800, 'g crushed tomato','or 700g passata');
	i.add(500, 'ml chicken broth','low sodium');
	i.add(500, 'ml water');
	i.add(3, ' tbsp tomato paste');
	i.add(2, ' tsp Worcestershire sauce');
	i.add(400, 'g canned kidney beans','drained');
	i.add(1, ' tsp salt');
	i.add(1, ' tsp pepper');
	i.add(100, 'g small pasta','note 1');
	i.add(25, 'g parmesan','grated');

i = new ingredient('Minestrone Vegetables: ','(Note 2)');
	i.add(1, ' celery rib','chopped 1.5cm');
	i.add(1, ' large carrot','peeled and diced 1.5cm');
	i.add(1, ' zucchini','chopped 1.5cm');
	i.add(1, ' potato','chopped 1.5cm');
	i.add(100, 'g green beans','trimmed and cut 2cm');
	i.add(60, 'g baby spinach','optional, or kale or similar');
	
i = new ingredient('To Serve:');
	i.add('Grated parmesan');
	i.add('Chopped Parsley');
	i.add('Crusty bread');
	
m = new method();
	m.add('Heat oil over high heat in a very large pot. Add bacon and cook for 2 minutes until starting to turn golden.');
	m.add('Add garlic and onion. Cook for 25 minutes until onion is translucent and bacon is light golden.');
	m.add('Add carrot, celery and zucchini and stir for 1 minute to coat.');
	m.add('Add crushed tomato, chicken broth, water, tomato paste, Worcestershire sauce, kidney beans, salt and pepper and stir. Bring to a simmer, then place lid and adjust heat so it’s simmering gently. Simmer for 20 minutes.');
	m.add('Add potato and beans and simmer for 5 minutes.');
	m.add('Add pasta and cook for time per pasta packet, minus 1&frac12; minutes.');
	m.add('Remove from stove, stir through parmesan and baby spinach and season with salt and pepper to taste.');
	m.add('Serve, garnished with parmesan and a sprinkle of parsley. Warm, crusty bread on the side would certainly be the cherry on top!');

n = new notes();
	n.add('Types of small pasta:');
		n.sub('Ditalini');
		n.sub('Tiny shells');
		n.sub('Risoni / orzo');
		n.sub('Baby maccaroni');
		n.sub('Alphabet pasta');
		n.sub('Star pasta');
	n.add('Substitute any vegetables, for a total of 6 cups, you want that are suitable for cooking in soup form. Add them to the pot based on how long they take to cook.');
	n.add('<strong>Vegetarian option:</strong>');
		n.write('Skip the bacon, use vegetable stock in place of chicken, and give the broth a flavour bump with one of these options:');
		n.sub('Increase the parmesan to 75g');
		n.sub('Add 2 tsp vegetable stock powder instead of salt, then add salt at the end to taste.');
	n.add('If you use small pasta and cook it for 1&frac12; minutes less than per packet time, it keeps fine in the soup broth for 3 - 4 days. Pasta does absorb liquid so it gets thicker, almost stew like. You can add a bit of water to thin it out, but not too much, or it will dilute the flavour. Consider it a soup on day 1, and Minestrone stew on day 2 and beyond.');
		n.write('Freezes well too. Cool, freeze, thaw, then reheat using prefered method.');
		
n = new nutrition();
	n.energy.cals = 394;
	n.carbs.g = 46;
	n.protein.g = 23;
	n.fat.g = 14;
	n.sfat.g = 4;
	n.chol.mg = 33;
	n.Na.mg = 1373;
	n.K.mg = 911;
	n.fibre.g = 8;
	n.sugar.g = 7;
	n.vitA.IU = 3617;
	n.vitC.mg = 19;
	n.Ca.mg = 144;
	n.Fe.mg = 4;
n.show();


