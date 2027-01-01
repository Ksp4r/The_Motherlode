const recipeData = {"title":"Keto Cauliflower bake with Cheese","version":"3.0.0","type":"Side","meal":["Side"],"style":["British","Australian","Italian"],"diet":["Keto","Nut Free"],"hero":["Cauliflower","Mozzarella"],"keyword":["Fast","Simple"]}

//Version 3.0.0





base = 8;

h = new header(`Keto Cauliflower bake with Cheese`);
	h.add(`A Deliciously Cheesy, Bacon loaded Keto Cauliflower Bake that's so easy and affordable to make it will become a regular at the dinner table. Not only for Low-carb people but the best way to cook cauliflower for sure.`);

new info('Style');

new info('Prep Time', '5 min');

new info('Cook Time','25 min');

new serving('Yield', 8, 'Serves');

new info('Derivative',`My Keto Kitchen`);

i = new ingredient();
	i.add(1, ' cauliflower','broken into florets');
	i.add(4, ' cups mozzarella','shredded');
	i.add(0.5, ' cup cheddar','Aged Tasty');
	i.add(1, ' cup sour cream');
	i.add(200, 'g bacon','cut into strips');
	i.add(0.5, ' medium onion','sliced');
	i.add(1, ' tbsp Italian herb mix');
	i.add(2, ' tsp garlic powder');
	


m = new method();
	m.add(`Preheat the oven to 180&deg;C. Blanch the cauliflower for 5 minutes and drain well, then add to a baking dish.`);
	m.add(`Coat the cauliflower evenly with the sour cream, add half the mozzarella and mix well.`);
	m.add(`Add the bacon strips on top, followed by the onion, herbs and garlic powder.`);
	m.add(`Add the rest of the mozzarella, followed by the grated cheddar, then bake for 25 minutes until golden.`);
	m.add(`Remove from the oven and serve hot.`);

n = new nutrition();
	n.serve = '1 cup';
	n.energy.cals = 296;
	n.carbs.g = 6;
	n.protein.g = 13;
	n.fat.g = 24;
	n.sfat.g = 12;
	n.chol.mg = 61;
	n.Na.mg = 429;
	n.K.mg = 360;
	n.fibre.g = 2;
	n.sugar.g = 3;
	n.vitA.IU = 459;
	n.vitC.mg = 35;
	n.Ca.mg = 251;
	n.Fe.mg = 1;
n.show();


