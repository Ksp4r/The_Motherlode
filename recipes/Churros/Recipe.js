const recipeData = {"title":"Churros","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Churros`,`Dessert`);
	h.add(' I am obsessed with Churros!! Great party food because they reheat well in the oven. If you don’t have a piping bag, just drop little dollops of dough in the oil and make churros doughnut balls!');
	
i = new info('Prep Time', '5 min');
i = new info('Cook Time', '15 min');
i = new serving('Yield', 12, 'Churros');
i = new info('Derivative','RecipeTin Eats');
	
{let i = new ingredient('Churros:');
	i.add(150, 'g plain flour');
	i.add(1, ' tsp baking powder');
	i.add(1, ' pinch salt');
	i.add(1, ' tbsp vegetable / canola / olive oil','not extra virgin olive oil');
	i.add(250, 'ml boiling water');
	i.add(500, 'ml vegetable / canola oil','for frying, extra as needed');	
i = new ingredient('Cinnamon Sugar Coating:');
	i.add(55, 'g caster sugar');
	i.add(2, ' tsp ground cinnamon');
i = new ingredient('Chocolate Sauce:');
	i.add(100, 'g dark / semi sweet chocolate chips','note 1');
	i.add(125, 'ml thickened cream');

}

m = new method('');
	m.add('Combine sugar and cinnamon in a shallow bowl, set aside.');
	m.add('Mix flour, baking powder and salt in a bowl. Add oil and water and mix until just combined. <note-ref>It should be a thick, gummy batter, like a wet sticky dough, not thin and watery.</note-ref>');
	m.add('Transfer dough into a piping bag with a 8mm star tip nozzle. Set aside while oil heats.');
	m.add('Heat 5cm oil over medium high in a small pot, wok or small but deep skillet <note-ref>(Note 2)</note-ref> to 170&deg;C, or until it takes 20 seconds for a small cube of bread to turn golden.');
	m.add('Pipe 15cm lengths of dough into the oil, snipping with scissors. <note-ref>Snip close to oil surface to avoid splash.</note-ref> Do 3 to 4 per batch. <note-ref>Makes 10 to 12 in total.</note-ref>');
	m.add('Cook for 2 - 3 minutes or until golden and crisp, rolling occasionally.');
	m.add('Remove onto paper towel lined plate to drain. Then roll in sugar. Serve hot with Chocolate Sauce!');
	
m = new method('Chocolate Sauce:');
	m.add('Place ingredients in a heatproof bowl and microwave in 30 second bursts, stirring in between, until smooth. Set aside for 5 minutes to cool and thicken slightly.');
	
n = new notes();
	n.add('Make sure you get chocolate for cooking (ie from baking aisle), not chocolate for eating! It melts properly.');
	n.add('I use a smallish pot which is large enough to make churros around 17cm long. To use minimal oil, the best is to a wok, because the shape means you can use less oil for the same surface area for frying. A deep small skillet also works great.');
	n.add('<strong>Make Ahead:</strong> Do not roll in sugar. Allow to cool completely, then store in airtight container (not in fridge). It will go soft. Reheat in 180&deg;C oven for 5 minutes or until crisp, then roll in sugar.');
	n.add('Some people have commented about the absence of sugar in the batter. It isn’t needed - the coating adds loads of sweetness, not to mention the dipping sauce!');
	


