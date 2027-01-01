const recipeData = {"title":"Christmas Doughnuts","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Christmas Doughnuts`,`Dessert`);
	h.add('Deck the table with dainty doughnut wreaths that make super-sweet Christmas treats.');
	
i = new info('Prep Time', '30 min');
	
i = new info('Cook Time', '15min');
	
i = new serving('Yield', 12, 'Doughnuts');
	
i = new info('Derivative','Tracy Rutherford');
	
i = new ingredient('');
	i.add(150, 'g self-raising flour');
	i.add(70, 'g caster sugar');
	i.add(80, 'ml milk');
	i.add(1, ' egg');
	i.add(1, ' tsp vanilla');
	i.add(50, 'g butter','melted and cooled');
	i.add(300, 'g icing sugar','sifted');
	i.add(60, 'ml hot water');
	i.add(60, 'g flaked almonds');
	
m = new method('');
	m.add('Preheat oven to 180&deg;C. Lightly grease a 12-hole mini doughnut pan.');
	m.add('Sift the flour into a large bowl. Stir in the sugar. Make a well in the centre. Use a fork to whisk together the milk, egg and vanilla in a jug. Add milk mixture and butter to the well and gently fold until combined. Spoon mixture into a piping bag fitted with a 1cm plain nozzle. Pipe into prepared pans.');
	m.add('Bake for 15 minutes or until doughnuts are golden and spring back when lightly touched. Set aside in pans for 10 minutes to cool slightly. Transfer to a wire rack to cool completely.');
	m.add('Place icing sugar in a bowl. Stir in water until smooth. Working with one at a time, carefully dip the underside of a doughnut into icing, allowing excess to drain off. Place, glaze-side up, on a wire rack and arrange the almonds on top. Set aside to set.');
	


