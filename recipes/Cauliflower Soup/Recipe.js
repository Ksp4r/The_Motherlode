const recipeData = {"title":"Cauliflower Soup","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Cauliflower Soup`,`Main`,``);

i = new info('Cook Time', '20 min??');

i = new serving('Yield', 4, 'Serves');

i = new ingredient('');
	i.add(1, ' Cauliflower');
	i.add(6, ' cups water');
	i.add(8, ' cloves garlic');
	i.add(1.5, ' tbsp olive oil');
	i.add(1.25, ' tsp sea salt');
	i.add(0.5, ' tsp black pepper');
	i.add(1, ' cup water<note-ref>extra</note-ref>');


m = new method('');
	m.add('Boil the Cauliflower in the water, then pour into a blender');
	m.add('Heat the oil in a saucepan. Add garlic and salt and cook until fragrant. Pour the extra water into the suacepan, then pour into the blender with the cauliflower.');
	m.add('Blend until smooth, serve and enjoy.');


