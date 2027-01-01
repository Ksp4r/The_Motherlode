const recipeData = {"title":"Cosy No Knead Bread","version":"2.4.0","type":"Side","meal":["Side","Loaf"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Cosy No Knead Bread`,`Side`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '5 hrs');

i = new serving('Yield', 1, 'Loaves');

i = new info('Derivative','Baccarat');
	i.add('Le Connoisseur');

i = new ingredient('');
	i.add(285, 'ml water','lukewarm');
	i.add(7, 'g instant yeast');
	i.add(7, 'g fine cooking salt');
	i.add(27, 'g olive oil');
	i.add(140, 'g wholemeal flour');
	i.add(230, 'g plain flour',',extra for kneading(!?) and dusting');

m = new method('');
	m.add('In a jug, stir together the lukewarm water and yeast, allow to stand for 1 minute.');
	m.add('Whisk dry ingredients together in a large bowl, add liquids (water and olive oil) and combine by hand until a dough forms, this should take about 1 minute. Add a little extra flour if too sticky to handle.');
	m.add('Place the dough into a bowl, cover with cling film and leave to rise for 2 hours, or until doubled in size.');
	m.add('Gently deflate the dough by hand, shape it into a ball, careful not to work it too much. Place on a sheet of baking paper, then transfer the sheet into a cast iron pot. Cover with the lid and let the dough rise for a further 45 minutes.');
	m.add('Dust the top of the dough lightly with flour.');
	m.add('Set the oven temperature to 210&deg;C and bake for 35 minutes, with the lid on (do not preheat the oven for this recipe). Remove the lid and bake for a further 15 minutes until golden brown. ');
	m.add('Take out of the oven and allow to cool completely before slicing (if you can wait that long)!');
	


