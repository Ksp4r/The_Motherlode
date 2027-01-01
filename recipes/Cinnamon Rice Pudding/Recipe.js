const recipeData = {"title":"Cinnamon Rice Pudding","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Cinnamon Rice Pudding`,`Dessert`,`A cosy, creamy rice pudding with the perfect soft rice texture - but not mushy and gluey. A hint of cinmamon and handful of raisins really elevates this into a dessert that can be served just as it is, straight out of the pot, rather than fussing with making a compote or similar that you really do need for plain rice puddings. But a scoop of vanilla ice cream will really take it over the top!`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '1, ' hr');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(15, 'g unsalted butter<note-ref>, for greasing');
	i.add(1000, 'ml milk<note-ref>, note 1');
	i.add(75, 'g sugar');
	i.add(2, ' tsp vanilla extract');
	i.add(150, 'g medium grain white rice<note-ref>, uncooked, note 2');
	i.add(75, 'g sultanas or raisins<note-ref>, note 3');
	i.add(0.75, ' tsp cinnamon');
	i.add(125, 'ml thickened cream<note-ref>, or a bit of butter');

m = new method('');
	m.add('Preheat oven to 180&deg;C (all-types). Grease a 10 cup casserole dish with butter.');
	m.add('Place milk, sugar and vanilla in a saucepan over medium high heat. Bring to a simmer, stirring to dissolve the sugar, until the surface is foamy.<note-ref>Do not boil, it will split.');
	m.add('Place rice, sultanas and cinnamon in baking dish. Pour over milk, give it a brief stir then cover with lid or foil.');
	m.add('Bake for 1 hour, stirring every 20 minutes to break up the rice that starts to set on the base.');
	m.add('After 1 hour, remove from oven and add cream. Give it a good stir. I like mine creamy so it oozes when you serve it.<note-ref>It will look a bit watery straight out of the oven but it evaporates quickly.');
	m.add('Serve immediately, just as is or with a scoop of vanilla ice cream if you want to take it over the top!');

n = new notes();
	n.add('I haven’t tried non-dairy but I see no reason why it wouldn’t work. For coconut milk, use 2 cups coconut milk and 1 cup water in place of dairy milk (but skip the cinnamon, I’d stir through some lime zest at the end and top with pineapple or mango for a tropical / South East Asian style).');
	n.add('I’ve tried all sorts of rice types and uncooked medium grain is by far the best for rice pudding, followed by risotto rice. Risotto rice (arborio) needs extra liquid, add 250ml water into the saucepan with milk, and cook for 1 hr 20 minutes.');
	n.add('Sultanas / raisins - either is fine. I know &frac12; cup Doesn’t sound like much but they expand about 3-4 times their size. Feel free to use other dried fruit of choice.');
	n.add('Cook times might take longer if your oven runs weak or you use a different type of rice. Just cover and keep cooking, adding water as necessary (you won’t need more milk), until the rice is cooked to your taste and it’s creamy. If it gets too thick, then just add hot water to loosen it up.');

	n.label('Storage:');
	n.add('Will firm up as it cools. Heat in microwave and add a splash of water to loosen it up. It reheats very well if you use medium grain rice (other rices are too temperamental and will either turn to mush or stay too hard).');

n = new nutrition();
	n.energy = '309cal';
	n.protein.v = '8g';
	n.fat.v = '10g';
	n.sfat.v = '6g';
	n.chol.v = '36mg';
	n.carbs.v = '48g';
	n.sugar.v = '20g';
	n.fibre.v = '1g';
	n.Fe.v = '1mg';
	n.Na.v = '81mg';
	n.K.v = '396mg';
	n.Ca.v = '225mg';
	n.vitA.v = '684IU';
	n.vitC.v = '1mg';
n.show();
	


