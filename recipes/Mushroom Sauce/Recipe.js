const recipeData = {"title":"Mushroom Sauce","version":"1.0.0","type":"Condiment","meal":["Condiment"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Mushroom Sauce`,`Condiment`);
	h.add('From steaks to chicken, chops to pasta, this creamy Mushroom Sauce is one you’ll make over and over again. See in post for more uses!');
	h.add('Luxurious yet simple, the key here is getting complexity into the sauce using wine, parmesan and broth. See note for how to lighten this up.');

i = new info('Prep Time','8 min');

i = new info('Cook Time', '12 min');

i = new serving('Yield', 3, 'Cups');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(28, 'g unsalted butter');
	i.add(0.5, ' tbsp olive oil');
	i.add(300, 'g mushrooms<note-ref>, sliced, note 1</note-ref>');
	i.add(1, ' pinch salt and pepper');
	i.add(2, ' cloves garlic<note-ref>, minced</note-ref>');
	i.add(65, 'ml white wine or rosé<note-ref>, dry, note 2</note-ref>');
	i.add(125, 'ml chicken / vegetable broth');
	i.add(250, 'ml thickened cream<note-ref>, note 3</note-ref>');
	i.add(30, 'g parmesan<note-ref>, finely grated, note 4</note-ref>');
	i.add(2, ' tsp fresh thyme leaves<note-ref>, or &frac12; tsp dried</note-ref>');

m = new method('');
	m.add('Heat oil and melt butter in a skillet over medium high heat. Add mushrooms and leisurely cook until golden brown - takes about 4 to 5 minutes. <note-ref>No need to stir constantly.</note-ref>');
	m.add('Just before they’re done, add the garlic and a pinch of salt and pepper. Cook until garlic is golden. <note-ref>~ 1 minute.</note-ref>');
	m.add('Add white wine. <note-ref>It will sizzle!</note-ref> Stir, scraping the bottom of the skillet, for 1 minute or until mostly evaporated.');
	m.add('Add broth, cream and parmesan. Stir, then lower heat to medium so the sauce is simmering. <note-ref>Do not boil rapidly, as cream may split.</note-ref>');
	m.add('Stir occasionally and simmer for 2 - 3 minutes until it thickens. <note-ref>It shouldn’t be super thick, this is a rich sauce.</note-ref>');
	m.add('Stir through thyme, adjust salt and pepper to taste and remove from stove. Serve over steak or other cooked protein. Toss through pasta, stuff into baked potatoes, serve with roast beef, chicken, pork or smothered omelettes!');

n = new notes();
	n.add('Any mushrooms are fine here. I used standard white button mushrooms and brown button mushrooms (Swiss Brown / Cremini). Can use MORE mushrooms if planning to stuff into something like baked potatoes.');
	n.add('Any dry white is fine here, avoid woody / oaky ones (eg Chardonnay) and sweet ones. I like Sauvignon Blanc and related varieties, Pinot Gris, and rosé wines are terrific too. <br/><br/><strong>Non-alcoholic sub:</strong> Use extra &frac14; cup broth and do not skip the parmesan! Essential for flavour ');
	n.add('If you can’t find thickened or heavy cream, just use a high fat % cream (30%+, check carton). If using low fat, non-thickened cream, adjust the recipe as follows:');
	n.sub('Mix 1 tsp cornflour with a splash of low fat cream.');
	n.sub('Once dissolved, mix in remaining cream. <note-ref>Cornflour acts as a thickener to compensate for using light cream.</note-ref>');
	n.sub('Nutrition will reduce by 100cal per serve.');
	n.add('Makes enough to spoon over 4 - 5 steaks or other pieces of protein, 250g uncooked long strand pasta, or about 300g of uncooked short pasta (ziti, penne, orchiette). Will stuff 2 - 3 large sweet potatoes generously.');

n = new nutrition();
	n.serve = '&frac34; cup';
	n.energy.cals = 337;
	n.protein.g = 6;
	n.fat.g = 31;
	n.sfat.g = 18;
	n.chol.mg = 101;
	n.carbs.g = 5;
	n.sugar.g = 1;
	n.Fe.mg = 0.6;
	n.Na.mg = 157;
	n.K.mg = 319;
	n.Ca.mg = 130;
	n.vitA.IU = 1130;
	n.vitC.mg = 3.1;
n.show();


