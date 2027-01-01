const recipeData = {"title":"Rum & Raisin Profiterole Wreath","version":"2.4.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian"],"hero":["Chocolate","Rum"],"keyword":["Christmas"]}

//Version 2.4.0






h = new header(`Rum & Raisin Profiterole Wreath`);

i = new info('Prep Time','40 min');

i = new info('Cook Time','40 min');

i = new serving('Yield', 24,  'Serves');

i = new info('Derivative','Sunbeamfoods.com.au');

i = new ingredient();
	i.add(125, 'g butter','cubes, softened');
	i.add(3, ' tsp sugar');
	i.add(250, 'ml water');
	i.add(145, 'g plain flour','sifted');
	i.add(0.5, ' tsp vanilla bean paste');
	i.add(4, ' extra large eggs');
	i.add(220, 'g white chocolate melts');
	i.add(100, 'g dark chocolate melts');
i = new ingredient('Rum & Raisin Custard:');
	i.add(80, 'g raisins');
	i.add(2, ' tbsp rum');
	i.add(250, 'ml milk');
	i.add(175, 'ml thickened cream');
	i.add(1, ' tsp vanilla bean paste');
	i.add(3, ' egg yolks');
	i.add(75, 'g caster sugar');
	i.add(50, 'g plain flour','sifted');
i = new ingredient('To Serve:');
	i.add('Chocolate sauce');
	i.add('Cherries');
	i.add('Raspberries');
	i.add('Mint leaves');

m = new method('Make the Custard:');
	m.add('Combine the raisins and rum in a small bowl and allow to soak for 10 minutes. Drain and roughly chop the raisins.');
	m.add('Combine the milk, cream and vanilla in a medium sized, heavy based saucepan over medium heat and stir until warmed.<note-ref>Don&#x2019;t let the milk come to a boil.</note-ref>');
	m.add('In a separate bowl, combine the egg yolks and sugar, whisk until mixed then add the flour and whisk to incorporate.');
	m.add('Gradually add the egg mixture to the milk, whisking over a medium heat, until it is all incroporated. <note-ref>The custard will thicken.</note-ref> Continue to whisk until smooth. Remove from heat and allow to cool slightly before stirring through the soaked raisins.');
m = new method('Make the Choux Pastry:');	
	m.add('Preheat the oven to 190&deg;C. Line 2 large baking trays with baking paper.');
	m.add('In a medium saucepan, combine the butter, sugar and water. Stir over a medium-high heat until the water begins to boil and the butter has melted. Remove from heat, add the flour and, with a wooden spoon, vigorously mix to combine. <note-ref>The mixture will begin to resemble a dough.</note-ref> Return the pan to medium heat and cook for a further 1 - 3 minutes, stirring, until you notice the dough pulling away from the sides of the pan. Spoon the dough into the bowl of a stand mixer and allow to cool slightly. <note-ref> 10 minutes.</note-ref>');
	m.add('Fit the stand mixer with a whisk attachment, add the vanilla bean paste and 1 egg and whisk until just combined. Repeat with the remaining eggs until the dough is glossy.');
	m.add('Transfer the mixture to a large piping bag fitted with a large, round, open tip. Spray the surface of the baking paper with a fine mist of water.');
	m.add('Pipe 12 rounds, evenly spaced, onto each prepared tray. Bake for 30 - 40 minutes, ensuring the oven door stays closed for the first 25 minutes, until the pastries are puffed and golden. In the final 5 minutes, prick the base of the pastries with a toothpick and return to the oven to dry out.');
	m.add('Turn off the oven and open the door, allowing the pastries to cool completely in the oven. Melt the white and dark chocolate in separate bowls.');
	m.add('Once the pastries are cool, dip each in melted chocolate (white or dark) and rest on a cooling rack until the chocolate sets.');
	m.add('Pipe each profiterole with rum and raisin custard. Arrange in a wreath shape on a large serving platter. Decorate with cherries, raspberries and mint leaves and Drizzle generously with chocolate sauce to serve.');


