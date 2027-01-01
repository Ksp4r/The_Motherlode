const recipeData = {"title":"Cauliflower Rice","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Cauliflower Rice`,`Side`,`Don’t make this expecting it to taste exactly like rice. It Doesn’t - the texture is different, the flavour is different. BUT it’s a tasty, much lower calorie alternative to rice with a neutral flavour that makes it a great healthy option for serving with saucy foods. Once doused with tasty stir fry sauces or curries, you may well forget you’re eating cauliflower. And think of what you can do with all the calorie credits!!! 77% less calories and 87% less carbs than rice!`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '5 min');

i = new serving('Yield', 3, 'Cups');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
	i.add(500, 'g cauliflower<note-ref>, in florets, note 1</note-ref>');


m = new method('');
	m.add('Fit food processor with grating disc. Place lid on, then push the florets into the feeding tube with the motor running on low.');
	m.add('Cauliflower will blitz into rice shaped bits! Can use raw but I prefer cooking it - use a method below.');

m = new method('Other Grating Methods:');
m.list.setAttribute('style','list-style-type:none;');
	m.add('<strong>Food processor, standard "S" blade:</strong> Fill halfway with florets, pulse 4-5 times until largest bits are the size of cooked rice (half will be couscous size, half rice sized). Repeat as needed.');
	m.add('<strong>Hand grating:</strong> Cut whole cauliflower into quarters, then grate by hand.');

m = new method('Cooking Options:');
m.list.setAttribute('style','list-style-type:none;');
	m.add('Only cook cauliflower rice until it is just cooked - don’t let it go soft and mushy (it gets watery).');
	m.add('<strong>Roasting:</strong> Drizzle with 1 tbsp olive oil. Toss, spread on tray, bake at 200&deg;C for 15 minutes, tossing halfway through cook time.');
	m.add('<strong>Microwave:</strong> Place in container with lid with vent open. Microwave 4-5 minutes on high until tender crisp. don’t overcook too soggy.');
	m.add('<strong>Oven steam:</strong> Place in covered baking dish, bake 200&deg;C for 20 minutes.');
	m.add('<strong>Stove:</strong> Heat 1 tbsp olive oil in large skillet over medium high heat. ');
	m.add('<strong>Optional:</strong> Cook 2 minced garlic cloves 20 sec until golden. Add rice, cook 4 to 5 minutes, stirring every minute or so, for 5 minutes until just cooked.');

m = new method('Serving:');
	m.list.setAttribute('style','list-style-type:none;');
	m.add('Serve in place of rice with stir fries, curries, anything saucy that you like serving with rice.');
	m.add('Use in place of rice or grains in salads and fried rice.');

n = new notes();
	n.add('If using frozen cauliflower, can microwave or oven steam from frozen. For other cook methods, thaw, drain excess liquid then cook per directions.');
	n.add('<strong>Cooking:</strong> Cauliflower rice cannot be use as a straight sub in recipes where rice is cooked in liquid because unlike normal rice, cauliflower rice does not need to absorb liquid to cook. ');
	n.add('<strong>Storing:</strong> Raw - airtight container for 5 days in the fridge, or freeze. Cooked - 4 days in the fridge (I find it gets a bit soggy after this)');

n = new nutrition();
	n.energy.cals = 35;
	n.protein.g = 3;
	n.fat.g = 1;
	n.sfat.g = 1;
	n.carbs.g = 7;
	n.sugar.g = 3;
	n.fibre.g = 3;
	n.Fe.mg = 1;
	n.Na.mg = 42;
	n.K.mg = 419;
	n.Ca.mg = 31;
	n.vitC.mg = 67;
n.show();



