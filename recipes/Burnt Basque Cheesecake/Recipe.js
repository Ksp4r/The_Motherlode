const recipeData = {"title":"Burnt Basque Cheesecake","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Burnt Basque Cheesecake`,`Dessert`,`My Burnt Basque Cheesecake recipe is unlike any cheesecake youíve had - with so many lovely textures, this twist on the cheesecake recipe is a must-try.`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '40 min');

i = new serving('Yield', 10, 'Serves');

i = new info('Derivative', 'Gemma Stafford');

i = new ingredient('');
	i.add(900, 'g full-fat≈£cream cheese<note-ref>, softened</note-ref>');
	i.add(340, 'g granulated sugar');
	i.add(6, ' large eggs<note-ref>, room temperature</note-ref>');
	i.add(240, 'ml cup heavy whipping cream');
	i.add(2, ' tbsp flour');


m = new method('');
	m.add('Preheat the oven to 200&deg;C and line a 25cm springform pan with parchment paper. In the bowl of a stand mixer, beat the cream cheese until creamy.');
	m.add('Add the granulated sugar and beat until smooth and no lumps of cream cheese remain.');
	m.add('Add the eggs one at a time, scraping down the sides of the bowl after each addition until thoroughly combined.');
	m.add('Beat in the heavy whipping cream and the flour until you have a smooth batter.');
	m.add('Pour into your prepared pan and bake for about 40-45 minutes. At this point, the top of the cheesecake should be a very dark brown. If not, turn the broiler on to high and watch the cheesecake very carefully. It will only take a minute or two to brown. Once it reaches the desired color, pull the cake out of the oven immediately.');
	m.add('Let cool to room temperature for 2 hours before covering and refrigerating until thoroughly chilled, at least 6 hours or overnight.');
	m.add('Serve cold, perhaps with a side of whipped cream, fresh berries and a glass of sherry.');

n = new notes();
	n.add('Be sure your cream cheese is softened and your eggs are at room temperature before you start mixing the batter; otherwise, it will remain lumpy and wonít mix evenly.');
	n.add('This is a big cheesecake and rises quite high in the oven. Be sure to use a 25cm springform pan or reduce the recipe to fit into a smaller pan.');
	n.add('Use parchment paper to line your pan for easy removal!');
	n.add('If using the broiler, you want the cheesecake to get very dark brown but not black. Brown will taste bittersweet; black will just taste bitter.');
	n.add('While the broiler is on, keep your oven mitts on so that you can remove the cake as soon as it is done - it can go from brown to black in a matter of seconds.');
	n.add('Leftover Basque cheesecake can be stored in an airtight container in your refrigerator for up to 3 days. ');


