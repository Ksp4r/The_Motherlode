const recipeData = {"title":"Tsoureki","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Tsoureki`,`Dessert`);
	h.add('This fabled recipe was bequethed to man by the greek godess of art and pastry. Only those deemed worthy may even look upon it without being spirited away to the river stix.');

i = new serving('Yield', 6, 'loaves');

i = new info('Derivative','Thia Vicki');

i = new ingredient('');
	i.add(6, ' eggs');
	i.add(250, 'g butter');
	i.add(1, ' cup milk','Warm');
	i.add(4, ' tbsp yeast','75g');
	i.add(2, ' tsp mahlepi');
	i.add(2, ' cup water','warm, to dissolve yeast');
	i.add(9/8, ' cup icing sugar');
	i.add(1, ' cup caster sugar');
	i.add('lemon rind','optional');
	i.add(2000, 'g plain flour');


m = new method('');
	m.add('In the warm water, dissolve the yeast and a couple spoonfulls of sugar. Make a well in the flour and pour in the yeast, cover with a little bit of flour and set aside.');
	m.add('In a large bowl, add the remaining sugar (icing / caster), mahlepi, eggs, warm milk, lemon rind and all but &frac12; cup of the warm butter, and mix.');
	m.add('Add the mixture into the well slowly and mix, taking in the flour while kneading.<note-ref>Dough should not be too stiff');
	m.add('Knead the dough with the remaining butter. cover with a plastic bag and let rest for 1 hour, or until dough has doubled in size.');
	m.add('Kneed and cut into 12 strips. Braid into 6 loaves.');
	m.add('Preheat oven to 180&deg;C and bake until browned. Enjoy, or gift to some lucky bastard.');


