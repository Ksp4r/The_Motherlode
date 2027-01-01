const recipeData = {"title":"Custard Pie","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Custard Pie`,`Dessert`,`This old-fashioned Custard Pie recipe is delicious, light, and creamy.`);

i = new info('Prep Time', '5 min');

 i = new info('Cook Time', '45 min');

 i = new serving('Yield', 8, 'Serves');

 i = new info('Derivative', 'Shauna Smart

i = new ingredient('');
i.add(3, ' cups milk');
i.add(1, ' cup sugar');
i.add(6, ' large eggs');
i.add(2, ' tsp vanilla');
i.add(1, ' dash nutmeg');
i.add(1, ' pie crust<note-ref>, frozen, unbaked');

m = new method('');
m.add('Preheat oven to 175&deg;C.');
m.add('Lightly spray a 24cm pie pan with non-stick spray.');
m.add('Place unbaked pie crust in the pan, pressing dough against the sides.');
m.add('Beat together sugar, eggs, nutmeg and vanilla. Add milk and whisk until smooth. Pour the mixture into the pie shell. Sprinkle nutmeg lightly over the top and bake for 45 minutes or until set.');

n = new nutrition();
n.energy = '300kcal';
n.protein.v = '8g';
n.fat.v = '12g';
n.sfat.v = '4g';
n.chol.v = '132mg';
n.carbs.v = '40g';
n.sugar.v = '30g';
n.fibre.v = '1g';
n.Fe.v = '1mg';
n.Na.v = '173mg';
n.K.v = '189mg';
n.Ca.v = '126mg';
n.vitA.v = '327IU';
n.show();



