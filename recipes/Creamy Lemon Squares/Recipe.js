const recipeData = {"title":"Creamy Lemon Squares","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Creamy Lemon Squares`,`Dessert`,``);

i = new info('Prep Time', '30 min');

i = new info('Cook Time', '45 min');

i = new serving('Yield', 6, 'Squares');

i = new info('Derivative','daintfood.com');

{let i = new ingredient('Crust:');
	i.add(4, ' tbsp butter<note-ref>, melted and cooled, extra for pan');
	i.add(1.5, ' cups graham crackers<note-ref>, crumbed');
	i.add(0.25, ' cup sugar');
i = new ingredient('Filling:');
	i.add(2, ' large egg yolkes');
	i.add(415, 'ml sweetened condensed milk');
	i.add(0.5, ' cup fresh lemon juice<note-ref>, ~3 lemons');

}
m = new method('Crust:');
	m.add('Preheat oven to 180&deg;C. Brush a square baking dish with melted butter.');
	m.add('Combine cracker crumbs, sugar and butter and blend to mix. Press mixture into bottom of prepared pan.');
	m.add('Bake 8-12 minutes until lightly browned,, then let cool for 30 minutes.');

m = new method('Filling:');
	m.add('In a large bowl, whisk together egg yolks and condensed milk. Add lemon juice and whisk until smooth.');
	m.add('Pour filling into cooled crust, carefully spread to edges. Bake until set, about 15 minutes.');
	m.add('Cool in the pan on rack. Chill at least 1 hour, then serve with whipped cream.');
	


