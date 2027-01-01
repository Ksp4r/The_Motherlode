const recipeData = {"title":"Chai Spice Mix","version":"3.0.0","type":"Condiment","meal":["Condiment"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Chai Spice Mix`,`Condiment`);
	h.add('Make your own chai desserts at home with this Chai Spice Mix recipe. This easy spice blend adds instant warming flavors to beverages, baked goods and more.');
	
i = new info('Prep Time', '5 min');
	
i = new serving('Yield', 0.5, 'Cups');

i = new info('Derivative','Shugary Sweets');
	
{let i = new ingredient('');
	i.add(3, ' tbsp ground cinnamon');
	i.add(2, ' tbsp ground ginger');
	i.add(1, ' tbsp ground cardamom');
	i.add(1, ' tsp ground nutmeg');
	i.add(1, ' tsp ground cloves');
	i.add(0.5, ' tsp black pepper');

}

m = new method('');
	m.add('Place ingredients into an airtight container and shake to mix. Store in a cool, dry location until ready to use.');
	
n = new notes();
	n.add('Ground spices like this chai blend keep more or less indefinitely, if stored correctly.');
	n.add('Cardamom is essential to an authentic chai flavor. If you leave it out, the spice blend will still taste good but not have the distinct flavor that sets chai apart.');
	
n = new nutrition();
	n.serve = '1 tsp';
	n.energy.cals = 6;
	n.carbs.g = 1;
	n.Na.mg = 1;
	n.fibre.g = 1;
n.show();
	


