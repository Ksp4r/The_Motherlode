const recipeData = {"title":"Stabilized Whipped Cream","version":"2.3.1","type":"Condiment","meal":["Condiment"],"style":[],"diet":["Vegetarian","Gluten Free"],"hero":["Vanilla"],"keyword":[]}

//Version 2.3.1






h = new header(`Stabilized Whipped Cream`,`Condiment`);
	h.add('The perfect topping for your pies, cakes, cupcakes and more. You can even use it as a substitution for Cool Whip. It's sweet, holds its shape and doesn't melt. Made with cream cheese and NO gelatin!');

i = new info('Prep Time','20 min');

i = new serving('Yield', 20, 'Serves');

i = new info('Derivative','Stacie Vaughan');

i = new ingredient('');
	i.add(250, 'g cream cheese','softened');
	i.add(1, ' cup icing sugar');
	i.add(1, ' tbsp vanilla extract');
	i.add(2, ' cups thickened cream','cold');

m = new method('');
	m.add('Place a mixing bowl in the freezer for 15 minutes. In a separate mixing bowl, cream together with a mixer the icing sugar, cream cheese and vanilla until creamy and well mixed.');
	m.add('Remove the chilled bowl from the freezer. Add in the heavy cream and mix on medium speed for 1 - 2 minutes. Increase the speed to high and continue to mix until stiff peaks form.');
	m.add('Add the cream cheese mixture into the whipped cream and beat on medium speed for 1 - 2 minutes or until well mixed.');

n = new notes();
	n.add('For best results, use the full fat regular cream cheese. It will be a better consistency and not watery.');
	n.add('Store stabilized whipped cream in an airtight container in the fridge for 2 to 3 days.');
	n.add('I don’t recommend freezing any leftover whipped cream, but you can use it as a ingredient in desserts to freeze if you like.');
	n.add('Substitute the vanilla extract for other types of extracts depending on what you are making. You could try almond extract or lemon extract.');
	n.add('Add a few drops of food coloring to give it a hue to match your dessert.');
	n.add('Add a tablespoon of natural unsweetened cocoa powder to make chocolate whipped cream.');

n = new nutrition();
	n.energy.cals = 109;
	n.fat.g = 9;
	n.sfat.g = 6;
	n.chol.mg = 28;
	n.Na.mg = 11;
	n.carbs.g = 6;
	n.sugar.g = 6;
	n.protein.g = 1;
n.show();


