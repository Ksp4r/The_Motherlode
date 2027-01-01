const recipeData = {"title":"Irish Apple Cake","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Irish Apple Cake`,`Dessert`,`It doesn’t get much better than my mum’s Irish Apple Cake recipe - authentically Irish with tart Granny Smith apples and a streusel topping.`);

i = new info('Prep Time', '25 min');

i = new info('Cook Time', '1 hr 15 min');

i = new serving('Yield', 8, 'Serves');

i = new info('Derivative','Gemma Stafford');


i = new ingredient('Apple Cake:');
	i.add(115, 'g butter<note-ref>, room temperature</note-ref>');
	i.add(115, 'g sugar');
	i.add(2, ' tsp vanilla extract');
	i.add(2, ' large eggs');
	i.add(177, 'g plain flour');
	i.add(1, ' tsp baking powder');
	i.add(1, ' tsp cinnamon');
	i.add(0.125, ' tsp salt');
	i.add(3, ' tbsp milk');
	i.add(3, ' granny smith apples<note-ref>, peeled and sliced thinly</note-ref>');

i = new ingredient('Streusel Topping:');
	i.add(105, 'g plain flour');
	i.add(21, 'g rolled oats');
	i.add(115, 'g sugar');
	i.add(1 + 1/6, ' tsp salt');
	i.add(85, 'g butter');

m = new method('');
	m.add('Preheat oven to 175&deg;C. Butter and line a 22.5cm baking pan.');

m = new method('Prepare the Streusel Topping:');
	m.add('In a medium bowl, combine the flour, oats, sugar, and salt. Next rub in the cold butter until fully incorporated and you’ve reached the texture of coarse breadcrumbs. Set aside in the fridge while you make the cake.');

m = new method('Make the Apple Cake');
	m.add('Cream the butter and the sugar together in a large bowl until light and fluffy. Add in the vanilla then beat in the eggs one at a time.');
	m.add('In a separate medium bowl combine the flour, baking powder, cinnamon and salt.');
	m.add('Fold the dry ingredients into the wet along with the milk. Once the batter has formed, transfer it to the prepared cake pan and lay on the sliced apples, making sure they are arranged in one even layer.');
	m.add('Cover the apples with all the streusel topping and bake for 1 hour 15 minutes, or until the top is golden brown all over and crisp.');
	m.add('Remove from the oven and allow cooling slightly before turning out of the tin. When ready to serve, dust the cake with powdered sugar, slice and enjoy.');

n = new notes();
	n.add('This cake will last up to 4 days at room temperature. You can also freeze it for up to 1 month. Just allow defrosting fully before serving. You can also refresh it a little in the microwave or cover it in foil in a 180&deg;C oven for 15 minutes.');
	n.add('I use granny smith apples when baking this cake because their slightly tart flavor really balances out the sweetness of whatever they are added to. Also, they hold their shape and stay in slices for a nice presentation.');
	


