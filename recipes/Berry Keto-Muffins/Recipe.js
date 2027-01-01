const recipeData = {"title":"Berry Keto-Muffins","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Keto"],"hero":[],"keyword":[]}

//Version 3.0.0





base = 12;

new header(`Berry Keto-Muffins`,`Dessert`,`I whipped these up this morning and am so delighted with them! I am sure these will become your new favourite muffin. I decided to run the nutritional data on these and was pleased to see these are only 31% low GI carb: 53% fat: 16% protein. In fact each muffin contains 8 grams of protein, 11 grams of good fats and 6 Net Carbs. So one of these may be enjoyed each day, but you are best to leave these until week 3, once your body is in a more stable ketogenic state.`);
  
i = new info('Cook Time', '25 min');

i = new serving('Yield', 12, ' muffins');

i = new info('Derivative', 'Deborah Murtagh');

i = new ingredient('');
	i.add(0.5, ' cup coconut flour');
	i.add(1, ' cup almond flour');
	i.add(12, ' large blackberries / boysenberries');
	i.add(1.5, ' cups cultured buttermilk / yoghurt');
	i.add(0.5, ' cup yacon syrup / 2 tbsp maple syrup');
	i.add(1, ' tsp baking powder');
	i.add(25, ' drops Orange Nu-Stevia','optional');
	i.add(0.25, ' cup chia seeds');
	i.add(3, ' eggs');
	i.add(1, ' tsp vanilla');
	i.add(2, ' tsp plum / raspberry powder','optional');
	i.add('Olive oil cooking spray','optional');


m = new method('');
	m.add('Preheat your oven to fanbake 170&deg;C');
	m.add('In a mixing bowl whisk together your eggs, yacon, Orange Nu-Stevia, vanilla and cultured buttermilk or yoghurt.');
	m.add('Whisk in your sifted coconut flour, almond flour and baking powder until smooth.');
	m.add('Add your berry powder if using and stir in your chia seeds.');
	m.add('Place 12 cupcake cases into a muffin pan and spray with olive oil cooking spray.');
	m.add('Fill your cases with even amounts of mixture and place one frozen berry on top of each muffin.');
	m.add('Bake for 25 mins.');
	m.add('Enjoy fresh or you can freeze these too!');

n = new notes();
	n.add('One muffin can be used to replace a fruit serve from Week 3 onwards. From Week 4 they are delicious warm with Greek or coconut yoghurt on the side as a fruit and fat serving.');




