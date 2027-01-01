const recipeData = {"title":"Chicken, Bacon & Pumpkin Risotto","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chicken, Bacon & Pumpkin Risotto`,`Main`,`Risotto is a great alternative to pasta and potatoes and this Chicken, Smoked Bacon and Pumpkin version packs a punch of flavour.`);

i = new info('Derivative','YourLifeChoices');

i = new ingredient('');
	i.add(2, ' chicken breasts<note-ref>, diced');
	i.add(4, ' rashers smoked bacon');
	i.add(0.5, ' cup grated pumpkin');
	i.add(1, ' tbsp olive oil');
	i.add(2, ' cloves garlic<note-ref>, chopped');
	i.add(1, ' tsp mustard<note-ref>, optional');
	i.add(1, ' pinch black pepper');
	i.add(1, ' cup white wine');
	i.add(1000, 'ml hot vegetable stock');
	i.add(2, ' cups arborio rice');
	i.add(2, ' tbsp cream/sour cream');
	i.add(1, ' bunch fresh parsley<note-ref>, choppped');

m = new method('');
	m.add('Preheat large frying pan on high heat, add olive oil, chicken, smoked bacon, pumpkin and fry until chicken starts to brown, approximately 3-4 minutes and keep stirring.');
	m.add('Add garlic, mustard, black pepper and Arborio rice and fry until rice becomes transparent, approximately 2-3 minutes. Add the wine and keep stirring until the rice has absorbed all the wine.');
	m.add('While stirring add the vegetable stock one ladle at a time, waiting for the rice to absorb all the stock before adding the next ladle. Keep repeating this for 15 minutes, then taste the risotto (check if rice is cooked to your liking). If necessary, keep adding a ladle of stock and tasting until you are happy.');
	m.add('Add cream/sour cream and chopped parsley, and stir until combined. Serve with freshly grated/shaved parmesan cheese and a chilled glass of riesling.');
	


