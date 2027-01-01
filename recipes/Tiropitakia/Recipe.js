const recipeData = {"title":"Tiropitakia","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





h = new header(`Tiropitakia`,`Side`,`Golden and crispy on the outside fluffy in the inside and amazingly fragrant! This super easy 5 minute recipe for Grandma’s tiropitakia with flour and feta cheese will become your kids favorite!`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '25 min');

i = new serving('Yield', 30, 'Pieces');

i = new info('Derivative', 'Eli K. Giannopoulos');

i = new ingredient('');
	i.add(500, 'g self raising flour');
	i.add(200, 'g Greek yoghurt');
	i.add(100, 'g olive oil');
	i.add(100, 'g vegetable oil');
	i.add(450, 'g feta<note-ref>, crumbled</note-ref>');
	i.add(2, ' eggs');
	i.add('Salt and pepper');
	i.add('Dried oregano<note-ref>, optional</note-ref>');


m = new method('');
	m.add('Preheat the oven to 180&deg;C. Add all the ingredients in a large bowl. Mix using a spoon until almost incorporated. Knead a little bit with your hands until you have a smooth dough.');
	m.add('Line a large baking tray with baking paper. Form the dough in round balls and place on the parchment paper. <note-ref>About 30 tiropitakia. </note-ref> Flatten a little bit with your hands.');
	m.add('Bake for about 25-30 min, until nicely coloured and cooked through. Enjoy!');


