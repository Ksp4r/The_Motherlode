const recipeData = {"title":"Pumpkin & Hazelnut Teacake","version":"2.4.0","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian"],"hero":["Pumpkin","Hazelnut"],"keyword":["Simple"]}

//Version 2.4.0






h = new header(`Pumpkin & Hazelnut Teacake`,`Dessert`);
	h.add('On a lazy afternoon, there’s little better than a cup of tea and a teacake with friends. Here’s one of our favourites that’s a bit different from the norm.');

i = new info('Cook Time', '50 min');

i = new info('Derivative','Your Life Choices');

i = new ingredient();
	i.add(3, ' tbsp canola oil');
	i.add(3, ' tbsp brown sugar','firmly packed');
	i.add(2, ' eggs','lightly beaten');
	i.add(0.75, ' cup pumpkin puree');
	i.add(0.5, ' cup honey');
	i.add(1, ' cup whole wheat flour');
	i.add(0.5, ' cup plain flour');
	i.add(2, ' tbsp flasxseed');
	i.add(0.5, ' tsp baking powder');
	i.add(0.5, ' tsp ground nutmeg');
	i.add(0.25, ' tsp ground cloves');
	i.add(0.5, ' tsp ground allspice');
	i.add(0.5, ' tsp ground cinnamon');
	i.add(0.25, ' tsp salt');
	i.add(2, ' tbsp hazelnuts','chopped');
	i.add('Non stick cooking spray');

m = new method();
	m.add('Preheat the oven to 180&deg;C and lightly coat a 20 x 10cm pan with cooking spray.');
	m.add('In a bowl, add the oil, honey, brown sugar, pumpkin and eggs. beat with an electric mixer on low until well blended.');
	m.add('In a seperate bowl, whisk the baking powder, allspice, flaxseed, cinnamon, nutmeg, salt, cloves and both flours until well mixed. Add to the pumpkin mixture and beat, with the electric mixer on medium, until blended.');
	m.add('Pour the mixture into the pan and sprinkle hazelnuts across the top, pressing them into the batter. Bake for 50 minutes, then let rest in the pan for 10 minutes before turning out onto a wire rack to cool. ');


