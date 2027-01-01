const recipeData = {"title":"Pumpkin & Walnut Cupcakes","version":"2.4.0","type":"Dessert","meal":["Dessert","Cupcakes"],"style":[],"diet":["Vegetarian"],"hero":["Pumpkin","Walnut"],"keyword":[]}

//Version 2.4.0






h = new header(`Pumpkin & Walnut Cupcakes`,`Dessert`);
	h.add('These cupcakes are particularly moist and delicious – the pumpkin flavour is barely noticeable. Add grated vegies and nuts for extra goodness.');

i = new info('Cook Time','20 min');

i = new info('Derivative','Louise Keats');

i = new ingredient();
	i.add(2, ' eggs');
	i.add(60, 'ml milk');
	i.add(100, 'g brown sugar','or rapadura sugar');
	i.add(125, 'ml extra virgin olive oil','or walnut oil');
	i.add(125, 'g pumpkin','coarsely grated');
	i.add(55, 'g almond meal');
	i.add(45, 'g walnuts','chopped');
	i.add(160, 'g wholemeal self raising flour');
	i.add(0.5, ' tsp ground cinnamon / cardamom');
	i.add(1, ' lemon','zested');
	
i = new ingredient('Lemon Cheese Cream Icing:');
	i.add(150, 'g cream cheese','room temperature');
	i.add(60, 'g icing sugar','sifted');
	i.add(2, ' tsp lemon juice','extra to taste');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Line 12 muffin pans with cupcake paper');
	m.add('In a large bowl, whisk together the eggs, milk, sugar and oil. Stir in the pumpkin, almond meal and walnuts. Add the flour and spice and stir until just combined.');
	m.add('Divide the mixture among the pans and bake for 20 minutes or until a skewer inserted in the center comes out clean.');
	m.add('Set aside for 5 minutes, then transfer to a wire rack to cool completely.');
m = new method('Make the Icing:');
	m.add('Use an electric beater to beat the cream cheese, icing sugar and 2 tsp of the lemon juice in a bowl until smooth. Add lemon juice, beating until smooth, to taste.');
	m.add('Use a piping bag fitted with a 1cm plain nozzle to pipe the icing over the cupcakes. sprinkle with zest and serve.');

n = new notes();
	n.add('These cupcakes can be stored, un-iced, in an airtight container for up to 3 days, or iced for 2 days in an airtight container in the fridge.');
	n.add('You can make these cupcakes and freeze, un-iced, in an airtight container for up to 1 month. Wait until they’re completely thawed before icing.');
	n.add('For a nut-free version, omit the walnuts (the mixture will make 11 cupcakes) and replace the almonds with a ground seed mix, such as a mix of ground pepitas, sunflower seeds and sesame seeds.');

n = new nutrition();
	n.energy.cals = 295;
n.show();


