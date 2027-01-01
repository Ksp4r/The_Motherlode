const recipeData = {"title":"Chicken Tetrazzini","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Chicken Tetrazzini`,`Main`,`A big, creamy pasta bake with juicy chicken and mushrooms. Cheesy, hot and completely delicioius! Rumoured to be named after an Italian opera star Luisa Tetrazzini when an American Chef created this dish for her. So it’s not authentic Italian - but it Doesn’t make this any less delicious!!`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '1 hr');

i = new serving('Yield', 8, 'Serves');

i = new info('Derivative','RecipeTin Eats');

{let i = new ingredient('Chicken:');
	i.add(500, 'g spaghetti<note-ref>, cooked per packet, Note 1');
	i.add(30, 'g butter');
	i.add(500, 'g chicken thigh<note-ref>, skinless, boneless, Note 2');
i = new ingredient('Cramy Sauce:');
	i.add(60, 'g unsalted butter');
	i.add(500, 'g mushrooms<note-ref>, sliced 0.5cm thick');
	i.add(2, ' cloves garlic');
	i.add(1, ' onion<note-ref>, finely chopped');
	i.add(4, ' tbsp flour');
	i.add(500, 'ml milk');
	i.add(250, 'ml thickened cream<note-ref>, substitiute more milk');
	i.add(500, 'ml chicken stock<note-ref>, low sodium');
	i.add(0.5, ' tsp black pepper');
	i.add(1, ' tsp salt');
	i.add(200, 'g cheddar/jack/colby cheese<note-ref>, shredded');

}

m = new method('Chicken:');
	m.add('Melt butter in a large pot over high heat. Add chicken, sprinkle with pinch of salt and pepper. Cook 1&frac12; minutes until golden.');
	m.add('Turn chicken, sprinkle with salt and pepper. Cook 1 minute until golden then remove onto plate - Doesn’t need to be fully cooked (will cook more in oven).');
	m.add('Rest 5 minutes, then chop into small pieces, or shred.');

m = new method('Pasta & Sauce:');
	m.add('Preheat oven to 160&deg;C.');
	m.add('Melt butter over high heat in the same pot. Add mushrooms and cook for 4 minutes until starting to go floppy but not yet golden.');
	m.add('Add garlic and onion, cook for 3 minutes until mushrooms are golden. Add a pinch of salt and pepper halfway through.');
	m.add(' Turn heat down to medium. Add flour. Stir for 30 seconds. Add milk and stir for 10 seconds or until it thickens.');
	m.add('Add chicken stock, cream, salt and pepper. Stir, then let the mixture heat up, stirring every now and then so it Doesn’t catch on the base, and cook until the sauce thickens enough so you can draw a path on the back of the spoon. Do not make it very thick - it gets thicker in next steps.');
	m.add('Turn stove off. Stir through half the cheese (will melt in oven), then add pasta and chicken. Toss to mix, taste and add more salt if needed.');
	m.add('Pour into 23 x 33cm pan, smooth surface. Top with remaining cheese. Bake 25 minutes until golden and bubbly. Serve immediately!');

n = new notes();
	n.add('Risoni/orzo and other tiny pasta won’t create enough volume for this recipe so cook double the amount of pasta.');
	n.add('Thighs best because they stay juicier in things like pasta bakes where they’re cooked for longer than ideal. Breast and tenderloin fine too. Can also use store bought rotisserie / roast chicken but sauce flavour won’t be as good - dissolving golden bits on base of pan from searing chicken ("fond") adds extra flavour into sauce.');
	n.add('Cool pasta absorbs less sauce while in oven, so pasta Doesn’t bloat and you don’t end up with a thick, sauceless pasta bale.');
	n.add('Substitutions for creamy sauce ingredients:');');
	n.add('<strong>Butter:</strong> Sub margarine. Sub with olive oil + switch 1 cup of the milk for cream (if you can, to make up richness/flavour). Butter is flavour, so try not to skip this. ');
	n.add('<strong>Flour:</strong> Any type of flour is fine here, white, wholemeal, self raising, gluten free. ');
	n.add('<strong>Cornflour/cornstarch gluten free sub:</strong>');
	n.add('Mix 3&frac12; tbsp with splash of water and add that in with the milk. And obviously, use GF pasta!');
	n.add('<strong>Milk:</strong> Any type. Dairy, non dairy, full fat, low fat, fresh, long life, milk powder (reconstituted). Up to 1&frac12; cups milk can be substituted with water. ');
	n.add('<strong>Stock/bouillon powder or cube or seasoning:</strong> Instead of liquid stock/broth - use 2 cubes or 4 tsp powder, chicken or vegetable (Vegeta is my fave). Sub with 1/2 cup extra parmesan + salt to taste.');
	n.add('<strong>Cheese:</strong> Add 75g shredded parmesan, or  1 - 1&frac12; tsp chicken stock powder.');
	n.add('Store in the fridge for up to 4 days, reheat in microwave. Keeps better than most pasta bakes because this is saucier so you don’t end up with sad dried up stodgy leftovers.');
	n.add('Toss hot pasta with dab of butter or drizzle of oil (stops it bloating), then let it cool. Make sauce, cool, toss with pasta and assemble pasta bake. Fridge 4 days or freezer 3 months, thaw then bake 40 minutes loosely covered with foil (remove for last 10 min). OR bake from frozen - foil covered for 50 minutes or until centre is piping hot, then remove cover and bake until cheese has golden spots.');

n = new nutrition();
	n.energy = '669cal';
	n.protein.v = '34g';
	n.fat.v = '34g';
	n.sfat.v = '20g';
	n.chol.v = '155mg';
	n.carbs.v = '58g';
	n.sugar.v = '7g';
	n.fibre.v = '3g';
	n.Fe.v = '2mg';
	n.Na.v = '955mg';
	n.K.v = '708mg';
	n.Ca.v = '328mg';
	n.vitA.v = '1,141IU';
	n.vitC.v = '3mg';
n.show();
	


