const recipeData = {"title":"Shepherd's Pie","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Shepherd's Pie`,`Main`,`A Hearty mince pie with peas, carrots and a soft golden mash topping`);

i = new info('Cook Time (Filling)', '50 min');

i = new info('Yields:', 6, 'serves');

i = new ingredient('');
	i.add(2, ' Onions');
	i.add(2, ' tbsp Olive Oil');
	i.add(2, ' Carrots<note-ref>Finely Chopped');
	i.add(4, ' cloves Garlic');
	i.add(1, ' Bay leaf');
	i.add(800, 'g Minced Beef');
	i.add(2, ' tbsp Tomato Paste');
	i.add(1.5, ' cup Chicken Stock');
i = new ingredient('');
	i.add(180, 'ml Red Wine');
	i.add(1/3, ' cup Worcesterchire Sauce');
	i.add(1.5, ' cups Parsley');
	i.add(1.5, ' cups Peas');
i = new ingredient('Mash:');
	i.add(1200, 'g Potatoes');
	i.add(375, 'g Cream');
	i.add(150, 'g Butter');


m = new method('Filling:');
	m.add('In a pan, cook the Onion, Garlic & Bay leaf for 7-10 minutes until soft. season to taste.');
	m.add('Add and break up the mince and cook for 5-7 minutes until brown.');
	m.add('Add the tomato paste and stir through.');
	m.add('Add the stock, wine & worcestershire sauce and bring to a boil.');
	m.add('Reduce heat and simmer for 25-30 minutes until thick.');
	m.add('Stir through the peas and parsley, season to taste.');

m = new method('Mash:');
	m.add('Cook the potatoes in salt water until tender, then drain.');
	m.add('Add the cream, butter & parmesan and mash until smooth. season to taste.');

m = new method('Assemble / Bake:');
	m.add('Preheat the oven to 200&deg;C');
	m.add('Place the filling into a ramakin and top with mash.');
	m.add('bake until mash turns golden.');
	m.add('Serve and enjoy.');


