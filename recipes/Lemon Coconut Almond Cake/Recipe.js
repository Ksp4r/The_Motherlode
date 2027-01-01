const recipeData = {"title":"Lemon Coconut Almond Cake","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Gluten Free"],"hero":["Lemon","Coconut","Almond","Vanilla"],"keyword":[]}

//Version 2.3.1






h = new header(`Lemon Coconut Almond Cake`,`Dessert`);
	h.add('Many people have tried this now and no one thinks of it as a gluten free cake. It’s just a delicious cake! Coconut and lemon is a lovely flavour combination with the subtle flavour of almond meal. Lovely springy, moist crumb like the fan-favourite orange cake. Bonus: Just about the fastest, easiest cake recipe I know!');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','40 min');

i = new info('Cooling Time', '1 hr');

i = new serving('Yield', 12, 'Slices');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(150, 'g unsalted butter');
	i.add(4, ' large eggs','60g each, room temperature');
	i.add(1, ' tsp vanilla extract');
	i.add(150, 'g caster sugar','note 1');
	i.add(135, 'g almond meal','note 2');
	i.add(0.25, ' tsp cooking salt');
	i.add(1, ' tsp baking powder');
	i.add(70, 'g desiccated coconut','unsweetened');
	i.add(1.5, ' tsp lemon zest');
	i.add(1, ' large lemon');
	i.add(25, 'g flaked almonds','optional, note 3');

m = new method('');
	m.add('Preheat obven to 180&deg;C. Grease a 20cm round cake pan<note-ref>, or springform pan,</note-ref> with butter, then line with baking paper.');
	m.add('Place the butter in a large microwavable bowl and melt in the microwave. Let cool for a couple of minutes.');
	m.add('Add egg, vanilla and sugar and whisk until combined.');
	m.add('Add almond meal, salt, baking powder, coconut and lemon zest. Whisk until combined.');
	m.add('Pour the minxture into the pan. Sprinkle over almond flakes. Bake 40 minutes. Cool 15 minutes in pan then carefully turn out onto cooling rack.');
	m.add('Cool at least 1 hour before cutting slices to serve. <note-ref>Moist enough to serve plain - doesn’t need cream or anything!</note-ref>');

n = new notes();
	n.add('Sub ordinary white sugar, caster sugar is just safer because it’s finer and dissolves easier.');
	n.add('Almond meal is ground almonds, common ingredient used to make gluten free baked goods with the bonus that it keeps the crumb moist and has lovely flavour. Almond flour is finer and usually made with peeled almonds but works as a direct substitute for almond meal. Hazelnut meal can also be used.');
	n.add('Almond flakes on the surface is optional. I originally added it to protect the surface a bit - without, it is deep golden. But I also like the extra texture and how it looks.');
	n.add('Keeps perfectly for 5 days - best in the fridge if it’s hot out.');
	
n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 208;
	n.carbs.g = 15;
	n.fat.g = 16;
	n.sfat.g = 10;
	n.chol.mg = 81;
	n.Na.mg = 73;
	n.K.mg = 103;
	n.fibre.g = 1;
	n.sugar.g = 13;
	n.vitA.IU = 392;
	n.vitC.mg = 0.4;
	n.Ca.mg = 34;
	n.Fe.mg = 1;
n.show();


