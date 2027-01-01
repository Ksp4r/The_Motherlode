const recipeData = {"title":"Banana & Nutella Bread","version":"3.0.0","type":"Dessert","meal":["Dessert","Loaf"],"style":[],"diet":["Vegetarian"],"hero":["Chocolate","Banana","Hazelnut"],"keyword":["Cake Mixer"]}

//Version 3.0.0






h = new header(`Banana & Nutella Bread`,`Dessert`);
	h.add('Our Saturday mornings involve sitting outside in the sun with a cookbook, a pot of peppermint tea and a slice of banana & Nutella bread. We love the smell of the freshly baked banana bread as it wafts through the house - it definitely wakes up the housemates.');

i = new info('Cook Time', '50 minutes');

i = new serving('Yield', 1, 'Cake');

i = new info('Derivative','Some Greek Book');

i = new ingredient('');
	i.add(150, 'g butter','room temperature, plus extra for greasing');
	i.add(1, ' cup brown sugar');
	i.add(2, ' eggs','whisked');
	i.add(4, ' small bananas','mashed, as ripe as you can find');
	i.add(2, ' cups plain flour','Note 3');
	i.add(1, ' pinch salt');
	i.add(1, ' tsp bi-carb soda');
	i.add(4, ' tsp Nutella','heaped, Note 1');


m = new method('');
	m.add('Preaheat the oven to 170&deg;C and butter a large loaf tin.');
	m.add('Place the butter and brown sugar in an electric mixer and mix on low speed until creamy. Add the whisked eggs and mashed banana.');
	m.add('Place the flour, salt and bicarbonate soda in a large bowl. Add the banana mixture and stir with a fork to combine.');
	m.add('Pour the mixture into the prepared loaf tin. Spoon the Nutella on top and, using a bamboo skewer, swirl through the mixture. Bake for 45-50 minutes, or until a skewer comes out clean.');
	m.add('Allow to cool in the tin for 10 minutes before removing to cool completely on a wire rack. slice and enjoy with a cup of tea.');

n = new notes();
	n.add('don’t be shy of adding extra Nutella if you want it.');
	n.add('You can freeze this bread for up to 6 weeks in an airtight container.');
	n.add('Substitutions:');
		n.sub('Substitute plain flour with wholemeal flour for a (slightly) healthier option.');



