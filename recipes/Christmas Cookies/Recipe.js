const recipeData = {"title":"Christmas Cookies","version":"2.3.1","type":"Dessert","meal":["Dessert","Cookies"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Vanilla"],"keyword":["Christmas"]}

//Version 2.3.1






h = new header(`Christmas Cookies`,`Dessert`);
	h.add('Looking for an easy Christmas cookie recipe? Serve these beautiful iced vanilla cookies after Christmas lunch or gift them to loved ones.');

i = new info('Prep Time','30 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield',30, 'Cookies');

i = new info('Derivative','Woolworths Fresh Ideas');

i = new ingredient('');
	i.add(150, 'g unsalted butter','room temperature');
	i.add(0.75, ' cup caster sugar');
	i.add(2, ' tsp vanilla extract');
	i.add(1, ' egg');
	i.add(2, ' cups plain flour');
	i.add(0.5, ' tsp baking powder');
	i.add(0.25, ' tsp salt');
	i.add(1, ' egg white');
	i.add(0.5, ' tsp lemon juice');
	i.add(1.5, ' cup pure icing sugar','sifted');

m = new method('');
	m.add('Using an electric mixer, beat butter, sugar and vanilla until pale and creamy. Add egg, beating until combined. Sift flour, baking powder and salt over butter mixture, then stir to combine. Shape dough into a disc, wrap in baking paper and refrigerate for 15 minutes to rest.');
	m.add('Meanwhile, preheat oven to 190&deg;C. Line 2 baking trays with baking paper.');
	m.add('Roll dough out between 2 sheets of baking paper until 5mm thick. Using assorted Christmas cookie cutters (about 5 x 8cm), cut shapes from dough, re-rolling scraps and cutting shapes. Place 4cm apart on trays, then bake, swapping trays halfway through cooking, for 12 minutes or until light golden. Stand on trays for 10 minutes before transferring to a wire rack to cool completely.');
	m.add('Meanwhile, to make the royal icing, lightly whisk egg white and lemon juice in a bowl. Gradually add icing sugar, whisking until smooth and combined. Spoon mixture into a piping bag fitted with a 2mm plain nozzle. Using picture as a guide, decorate cookies with icing. Stand for 30 minutes to set, then serve.');
	


