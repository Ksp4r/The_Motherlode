const recipeData = {"title":"Bread Winner","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":["Bread","Chorizo"],"keyword":[]}

//Version 3.0.0






h = new header(`Bread Winner`,`Main`);
	h.add('Here’s a kitchen trick every cook should know: how to turn kitchen staples such as bread, eggs and milk into a tasty bake layered with cheese, veggies and chorizo.');
  
i = new serving('Yield', 4, 'Serves?');

i = new info('Derivative', 'Good Taste');

{let i = new ingredient('');
	i.add(2, ' chorizo sausages','chopped');
	i.add(1, ' red capsicum','seeded and sliced');
	i.add(2, ' shallots','trimmed and scliced');
	i.add(18, ' slices bread','cubed');
	i.add(4, ' eggs','whisked');
	i.add(125, 'ml thickened cream');
	i.add(250, 'ml milk');
	i.add(4, ' tbsp fresh basil','chopped');
	i.add(80, 'g cheddar','grated');
	i.add('Olive oil');

}

m = new method('');
	m.add('Combine the chorizo and capsicum in a frying pan and cook over medium high heat, stirring, for 8 minutes or until chorizo is crisp. Stir in shallots.');
	m.add('Grease 4 375ml baking dishes with oil. Combine the eggs, cream and milk in a bowl. ');
	m.add('Layer the bread, chorizo mixture, basil and cheddar in the dishes. Pour over the egg mixture and set aside to soak for 1 hour.');
	m.add('Preheat the oven to 180&deg;C and bake for 25 minutes or until golden. Serve with a green salad or steamed vegetables.');




