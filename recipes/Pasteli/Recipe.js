const recipeData = {"title":"Pasteli","version":"2.4.0","type":"Dessert","meal":["Dessert","Snack"],"style":["Greek"],"diet":["Vegetarian","Lactose Free","Vegan","Gluten Free"],"hero":["Sesame Seeds","Honey"],"keyword":[]}

//Version 2.4.0






h = new header(`Pasteli`,`Dessert`);
h.add('Both recipes make delicious Greek sesame and honey bars, but my aunt’s version has a combination of honey and sugar. The sugar makes the candy crispier, and the more sugar you use in place of honey, the crisper the candy becomes. Since I like my pasteli soft, I use all honey. Either way, you have to try both, and let me know your favorite way to eat it!');

i = new serving('Yield', 20, 'Squares');

i = new info('Derivative','Dimitra’s Dishes');

i = new ingredient('Pasteli with Sugar:');
	i.add(3, ' tbsp Greek honey');
	i.add(170, 'g  sugar');
	i.add(250, 'g sesame seeds');
	i.add(90, 'g raw almonds','roughly chopped');

i = new ingredient('No Sugar Version:');
	i.add(1.5, ' cups Greek honey');
	i.add(3, ' cups raw sesame seeds');
	i.add(1, ' cup almonds or pistachios');
	i.add(0.5, ' tsp salt');
	i.add('Orange zest','optional');
	i.add(2, ' tbsp orange juice','optional');
	i.add('Cardamom seeds','optional');
	i.add('Vanilla extract','optional');

m = new method('Toast the Almonds / Sesame Seeds:');
	m.add('Spread out the almonds and sesame seeds on a wide, shallow pan.');
	m.add('Toast over meadium heat, stirring constantly, until lightly golden.');

m = new method('Pasteli with Sugar:');
	m.add('Line a 22.5cm square baking dish with baking paper. Add the honey and sugar to the seeds and nuts in the pan and reduce the heat to low. Cook, tossing, until the mixture begins to stick.', 3);
	m.add('Remove from heat and transfer the mixture to the baking dish. ');
	m.add('Flatten the mixture and set aside to cool to room temperature, or until slightly warm. Transfer to a cutting board and cut into serving pieces.');
	
m = new method('No Sugar Version:');
	m.add('Line a baking dish with baking paper. Add the honey, salt and orange juice to a small saucepan and bring to a boil.', 3);
	m.add('Reduce the heat and cook for about 5 minutes, then remove from heat.');
	m.add('Carefully add the toasted nuts and seeds to the honey mixture, along with the orange zest. Mix until well combined.');
	m.add('Transfer to the prepared baking dish, flatten the mixture and set aside to cool to room temperature.');
	m.add('Cover with plastic wrap and place in the fridge for a few hours to harden.');
	m.add('Cut into squares and serve.');
	
n = new notes();
	n.add('Working with honey and sugar can be tricky… and sticky! So, I wanted to share a few tips.');
		n.sub('When measuring the honey, use a little oil to coat the measuring cup first. The honey will slide right out.');
		n.sub('When you flatten the pasteli, first brush your spatula or the bottom of a measuring cup with oil to keep it from sticking and help create a smooth top.');
		n.sub('If you like this dessert thick, use a 20cm or 22.5cm square baking dish. However, try a 22.5 x 32.5cm pan or half-sheet baking tray if you want it thinner.');

n = new nutrition();
	


