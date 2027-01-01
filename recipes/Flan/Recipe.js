const recipeData = {"title":"Flan","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Flan`,`Dessert`,`This Latin dessert is sure to win your heart with creamy custard layered in smooth caramel. In this flan recipe, cream cheese is added for extra indulgence!`);

i = new info('Prep Time', '15 min');

 i = new info('Cook Time', '1, ' hr');

 i = new serving('Yield', 8, 'Slices');

i = new info('Derivative', 'Alyssa Rivers

i = new ingredient('Custard:');
i.add(225, 'g cream cheese<note-ref>, softened</note-ref>');
i.add(2, ' tbsp sugar');
i.add(5, ' large eggs');
i.add(400, 'ml sweetened condensed milk');
i.add(340, 'g evaporated milk');
i.add(2, ' tsp vanilla');

i = new ingredient('Caramel Topping:');
i.add(0.75, ' cup sugar');
i.add(0.25, ' cup water');

m = new method('Caramel Topping:');
m.add('In a heavy saucepan cook the sugar and water over medium heat until melted and boiling. Cook until it just begins to turn amber and then remove from the heat and pour into an ungreased 22.5 x 5cm high cake pan, or a 2L baking dish. It will turn hard in the bottom of the pan, but that’s okay.');

m = new method('Custard:');
m.add('Preheat the oven to 175&deg;C. In the bowl of a mixer, beat the cream cheese until smooth and no lumps remain. Add in the eggs one at a time, mixing until each is fully incorporated. You may have to scrape the bottom of the bowl between eggs to make sure there are no lumps of cream cheese left, otherwise, you will end up with lumpy custard.');
m.add('Add in the remaining ingredients and mix until smooth. Pour over the caramel topping in the pan.');
m.add('Place the pan in a larger baking dish or roasting pan with high sides and pour boiling water into the larger pan until it is about 2.5cm deep. Bake for 50-60 minutes, until the center, is still slightly jiggly.');
m.add('Remove from the oven and remove the pan from the larger baking dish. Cool for about an hour. Cover and refrigerate overnight.');
m.add('When ready to serve, place the pan on a baking sheet with hot water for about a minute to loosen the caramel from the pan, run a knife around the edge, and quickly and carefully invert onto a rimmed serving plate.');


n = new nutrition();
n.energy = '133kcal';
n.protein.v = '4g';
n.fat.v = '3g';
n.sfat.v = '1g';
n.chol.v = '116mg';
n.carbs.v = '22g';
n.sugar.v = '22g';
n.Fe.v = '1mg';
n.Na.v = '46mg';
n.K.v = '46mg';
n.Ca.v = '19mg';
n.vitA.v = '171IU';
n.vitC.v = '1mg';
n.show();


