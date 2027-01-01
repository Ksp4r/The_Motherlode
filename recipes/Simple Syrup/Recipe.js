const recipeData = {"title":"Simple Syrup","version":"3.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Simple Syrup`,`Method`,`Simple Syrup is a homemade recipe for the popular sweetener that can be used in cocktails, coffee, tea, and added to baked goods and desserts.`);

i = new info('Prep Time', '1 min');

i = new info('Cook Time', '2 min');

i = new serving('Yield', 1, 'cup');

i = new info('Derivative', 'Amanda Rettke');

i = new ingredient('');
	i.add(1, ' cup water');
	i.add(1, ' cup sugar');


m = new method('');
	m.add('Add the water and sugar to a medium saucepan. Bring to a boil and stir until all sugar has dissolved <note-ref>(1-2 minutes)</note-ref>.');
	m.add('Allow the syrup to cool. Then, place it in an airtight container. <note-ref>Store in the refrigerator for up to 3 weeks.</note-ref>');


