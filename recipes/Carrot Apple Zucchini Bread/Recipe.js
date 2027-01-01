const recipeData = {"title":"Carrot Apple Zucchini Bread","version":"3.0.0","type":"Dessert","meal":["Dessert","Loaf"],"style":[],"diet":["Vegetarian"],"hero":["Carrot","Apple","Zucchini"],"keyword":[]}

//Version 3.0.0






new header(`Carrot Apple Zucchini Bread`,`Dessert`);

i = new info('Prep Time', '10 min');
i = new info('Cook Time', '55 min');
i = new serving('Yield',24, 'serves');
i = new info('Derivative','Mom on Timeout');

i = new ingredient('');
	i.add(1, ' cup unsalted butter','melted');
	i.add(2, ' cups sugar');
	i.add(3, ' eggs','room temperature');
	i.add(0.25, ' cup fresh orange juice');
	i.add(1, ' tbsp vanilla extract');
	i.add(3.25, ' cups plain flour');
	i.add(0.5, ' tsp salt');
	i.add(2.5, ' tsp baking powder');
	i.add(0.75, ' tsp baking soda');
	i.add(1, ' tsp cinnamon');
	i.add(1, ' pinch ground cloves');
	i.add(1, ' pinch ground nutmeg');
	i.add(2, ' cups carrots','shredded');
	i.add(1, ' cup zucchini','shredded');
	i.add(1, ' cup apples','peeled and diced');
	i.add(0.5, ' cup pecans','chopped');
i = new ingredient('Cream cheese Frosting:');
	i.add(0.5, ' cup cream cheese','softened');
	i.add(0.25, ' cup butter','softened');
	i.add(3, ' cups caster sugar');
	i.add(3, ' tbsp orange juice','as needed');


m = new method('');
	m.add('Preheat oven to 180&deg;C. Grease and flour two 10 x 20cm loaf pans. Line with baking paper and set aside.');
	m.add('Place zucchini in a large kitchen towel. Bring up the four corners and twist. Squeeze the towel to extract all the liquid from the zucchini, or as much as you can. Set aside.');
	m.add('In a large bowl, whisk together flour, salt, baking powder, baking soda, cinnamon, cloves, and nutmeg together. Set aside.');
	m.add('In a separate large bowl, whisk together the butter and sugar. Add eggs, orange juice, and vanilla and whisk until combined.');
	m.add('Fold dry ingredients into wet ingredients along with the shredded carrots, shredded zucchini, apples, and pecans. Pour into prepared pans.');
	m.add('Bake until golden brown, 55 to 60 minutes, or until loaves spring back when gently pressed with fingers.');
	m.add('Let cool completely before icing.');

m = new method('Cream Cheese Frosting:');
	m.add('Cream together cream cheese and butter with a hand mixer.');
	m.add('Add in 2 cups of powdered sugar and continue mixing. Drizzle in orange juice until desired consistency is achieved. Frost bread and enjoy!');

n = new notes();
	n.add('The carrots and zucchini in this recipe are interchangeable. Feel free to use less or more of each. You just want three cups total.');

n = new nutrition();
	n.energy.cals = 264;
	n.protein.g = 4;
	n.fat.g = 13;
	n.sfat.g = 7;
	n.chol.mg = 53;
	n.carbs.g = 32;
	n.sugar.g = 18;
	n.fibre.g = 1;
	n.Fe.mg = 1.1;
	n.Na.mg = 199;
	n.K.mg = 160;
	n.Ca.mg = 43;
	n.vitA.IU = 2194;
	n.vitC.mg = 4;
n.show();



