const recipeData = {"title":"Vanilla Buttercream Frosting","version":"2.3.1","type":"Dessert","meal":["Dessert","Frosting"],"style":[],"diet":["Gluten Free","Vegetarian","Nut Free"],"hero":["Vanilla"],"keyword":["No Cooker","Fast"]}

//Version 2.3.1






h = new header(`Vanilla Buttercream Frosting`,`Dessert`);
	h.add('');

i = new info('Prep Time', '10 min');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(225, 'g unsalted butter','softened');
	i.add(500, 'g soft icing sugar','sifted');
	i.add(3, ' tsp vanilla extract');
	i.add(2, ' - 4 tbsp milk','to adjust thickness');

m = new method();
	m.add('Beat the butter with paddle attachment in a stand mixer for 3 minutes on high until it changes from yellow to almost white, and becomes fluffy and creamy.');
	m.add('Add the icing sugar gradually in 3 lots, beating slowly, then, once mostly incorporated, beat on high for a full 3 minutes until fluffy.');
	m.add('Add the vanilla and milk, then beat for a further 30 seconds. <note-ref>Use milk only if needed to make it lovely and soft, but still hold its form.</note-ref> Use immediately.');

n = new notes();
	n.add('Can be made ahead and refridgerated. Simply beat to re-fluff when ready to use.');

n = new nutrition();


