const recipeData = {"title":"Cinnamon Layer Cake","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Cinnamon Layer Cake`,`Dessert`,`This moist cake is so delicious, it needs no additions or fancy icing. And it’s perfect for afternoon tea.`);
	  
i = new info('Total Time:');
	i.add(1, ' hr');

i = new serving('Yield', 8, 'Serves');

i = new info('Derivative','YourLifeChoices');

i = new ingredient('');
	i.add(330, 'g caster sugar');
	i.add(0.5, ' cup mixed nuts<note-ref>, chopped');
	i.add(1, ' tbsp ground cinnamon');
	i.add(125, 'g butter<note-ref>, softened');
	i.add(2, ' eggs<note-ref>, beaten');
	i.add(1, ' tsp vanilla essence');
	i.add(1, ' tbsp lemon juice');
	i.add(300, 'g plain flour');
	i.add(0.5, ' tsp baking powder');
	i.add(0.5, ' tsp bicarb soda');
	i.add(0.25, ' tsp salt');
	i.add(1, ' cup sour cream');

m = new method('');
	m.add('Preheat the oven to 180&deg;C. Grease a 23cm square tin and line the base and sides with baking paper.');
	m.add('Combine &frac12; cup of the sugar with the nuts and cinnamon and set aside.');
	m.add('Using an electric mixer, cream the butter with the remaining sugar until light and fluffy. Gradually add the eggs with the vanilla and lemon juice, beating well. Sift the flour with the baking powder, bicarb soda and salt and add alternately to the butter mixture with the sour cream.');
	m.add('Spread half the batter into the prepared tin. Sprinkle with half the cinnamon mixture, then spread the remaining cake batter over the cinnamon. Sprinkle the rest of the cinnamon mixture on top.');
	m.add('Bake for 35-40 minutes or until a skewer inserted in the centre comes out clean. Remove the cake from the tin and serve warm on its own or with whipped cream flavoured with cinnamon.');
	


