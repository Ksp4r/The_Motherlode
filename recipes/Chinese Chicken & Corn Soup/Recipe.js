const recipeData = {"title":"Chinese Chicken & Corn Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chinese Chicken & Corn Soup`,`Main`,`This is a very quick to make soup that is one of all my all time favourites, it’s thick, creamy (but with no cream!), sweet from the corn, hearty and soul warming. I’ve been known to add greens to it, my favourite being chinese broccoli and broccolini, to make it a complete meal. Though this recipe is made with chicken, it is easily made vegetarian/vegan by omitting the chicken.`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '5 min');

i = new serving('Yield', 2, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(500, 'ml chicken/vegetable broth/stock');
	i.add(420, 'g creamed corn');
	i.add(1, ' tsp light/all-purpose soy sauce');
	i.add(1, ' tbsp Shaoxing wine / mirin / dry sherry');
	i.add(1, ' tsp ginger<note-ref>, minced');
	i.add(1, ' clove garlic<note-ref>, minced');
	i.add(1, ' tsp cornflour/cornstarch<note-ref>, mixed with a splash of cold water');
	i.add(1, ' egg<note-ref>, whisked');
	i.add(1, ' cup shredded cooked chicken');
	i.add('Salt and white pepper<note-ref>, to taste');
	i.add(3, ' tbsp sliced scallions/shallots<note-ref>, optional');

m = new method('');
	m.add('Place broth, creamed corn, soy sauce, Chinese cooking wine, ginger, garlic and cornflour / water mixture in a saucepan over high heat.');
	m.add('Bring to boil, then turn down the heat to medium and stir occasionally. Cook for 5 minutes or until slightly thickened.');
	m.add('Adjust seasoning with salt, turn off heat, and slowly whisk in the egg so it cooks in "ribbons" throughout the soup. This also thickens the soup.');
	m.add('Add the chicken, season with white pepper, and serve, garnished with scallions.');

n = new notes();
	n.add('A reader mentioned that she usually finishes it off with a drizzle of sesame oil which I sometimes do too! Sesame oil goes fabulously with this.');
	n.add('The soup freezes great, but it is best to leave out the cornstarch slurry and add that in when reheating. This is because things thickened with cornstarch tend to be a bit watery once frozen (fridge is ok, no effect). Not massively watery, because the corn and egg are thickeners too, but it isn’t quite as thick. Or if you are freezing leftovers, just add a little bit more cornstarch when reheating, if you want to thicken it slightly.');

n = new nutrition();
	n.energy = '360cal';
	n.protein.v = '31.7g';
	n.sec('Fat (total)');
i.add(11.8g';
	n.sfat.v = '1.4g';
	n.chol.v = '136mg';
	n.carbs.v = '37.3g';
	n.sugar.v = '14.7g';
	n.fibre.v = '7.2g';
	n.Fe.rdi = '7%';
	n.Na.v = '744mg';
	n.K.v = '222mg';
	n.Ca.rdi = '2%';
	n.vitA.rdi = '2%';
n.show();
	


